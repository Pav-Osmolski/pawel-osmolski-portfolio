<?php
declare(strict_types=1);

const SITE_ORIGIN = 'https://www.pawel-osmolski.com';
function e(string $value): string { return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function asset(string $path): string {
    $root = dirname(__DIR__);
    $publicDirectory = is_dir($root . '/public_html/assets') ? 'public_html' : 'public';
    $file = $root . '/' . $publicDirectory . '/assets/' . $path;
    return '/assets/' . $path . '?v=' . (is_file($file) ? substr(hash_file('sha256', $file), 0, 10) : '1');
}
function page_start(string $title, string $description, string $path = '/'): void {
    $is_home = $path === '/';
    require __DIR__ . '/header.php';
}
function page_end(): void { require __DIR__ . '/footer.php'; }
function player(string $title, string $src, string $fallback, string $image, bool $video = false): void {
?>
<div class="player <?= $video ? 'player--video' : '' ?>" data-player>
    <img src="<?= e(asset('images/' . $image)) ?>" alt="" loading="lazy" width="700" height="700">
    <div class="player__overlay"><span class="eyebrow"><?= $video ? 'Watch & listen' : 'Selected recordings' ?></span><h3><?= e($title) ?></h3>
        <button type="button" data-embed="<?= e($src) ?>" data-title="<?= e($title) ?>" hidden><span aria-hidden="true">▶</span> Load <?= $video ? 'video' : 'player' ?></button>
        <a href="<?= e($fallback) ?>">Open on <?= $video ? 'YouTube' : 'SoundCloud' ?> ↗</a>
        <small>Loading connects to <?= $video ? 'YouTube' : 'SoundCloud' ?>.</small>
    </div>
</div>
<?php }

function project_grid(array $projects, bool $software = false): void {
?>
<div class="projects">
<?php foreach ($projects as $project):
    $image = asset('images/' . $project['image']);
    $url = $project['url'] ?? null;
?>
    <article class="project">
        <a class="project__image<?= $software ? ' project__image--software' : '' ?>" data-lightbox
           data-caption="<?= e($project['caption'] ?? $project['detail']) ?>"
           href="<?= e($image) ?>" aria-label="View <?= e($project['name']) ?> image">
            <img src="<?= e($image) ?>" alt="<?= e($project['alt']) ?>" loading="lazy"
                 width="<?= $software ? 1774 : 1903 ?>" height="<?= $software ? 887 : 1063 ?>">
            <span aria-hidden="true">↗</span>
        </a>
        <div class="project__caption">
            <h3><?php if ($url): ?><a href="<?= e($url) ?>"><?= e($project['name']) ?></a><?php else: ?><?= e($project['name']) ?><?php endif; ?></h3>
            <?php if (isset($project['role'])): ?>
                <p><?= e($project['role']) ?></p>
            <?php endif; ?>
            <ul class="project-tools" aria-label="Tooling" role="list">
                <?php foreach ($project['tools'] as $tool): ?>
                    <li><?= e($tool) ?></li>
                <?php endforeach; ?>
            </ul>
            <p><?= e($project['detail']) ?></p>
            <?php if ($software && $url): ?>
                <a class="text-link" href="<?= e($url) ?>">View project on GitHub ↗</a>
            <?php endif; ?>
        </div>
    </article>
<?php endforeach; ?>
</div>
<?php }
