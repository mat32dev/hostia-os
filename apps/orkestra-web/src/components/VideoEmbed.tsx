import { youtube } from '@/data/content';

type Props = {
  videoId: string;
  title?: string;
  caption?: string;
};

export default function VideoEmbed({ videoId, title, caption }: Props) {
  const video = youtube.videos.find((v) => v.id === videoId);
  const resolvedTitle = title || video?.title || 'Video de HosT.ia';

  const jsonLd = video
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: video.title,
        description: video.description,
        thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
        uploadDate: video.date,
        embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
        contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
      }
    : null;

  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="aspect-video">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={resolvedTitle}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      {caption && (
        <figcaption className="border-t border-white/10 px-5 py-3 text-xs text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
