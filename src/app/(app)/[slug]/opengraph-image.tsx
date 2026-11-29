import { readFile } from 'fs/promises';
import path from 'path';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';

import { getBlogPostBySlug, getBlogPosts } from '@/features/blog/lib/blog';
import { siteConfig } from '@/lib/config';

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const MAX_LINE_LENGTH = 24;
const LINE_HEIGHT = 80;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

function wrapText(text: string, maxLength: number): string[] {
  const lines: string[] = [];
  for (let i = 0; i < text.length; i += maxLength) {
    lines.push(text.slice(i, i + maxLength));
  }
  return lines;
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [fontData, backgroundData] = await Promise.all([
    readFile(
      path.join(process.cwd(), 'public/fonts/MPLUSRounded1c-Medium.ttf')
    ),
    readFile(path.join(process.cwd(), 'public/og.png')),
  ]);
  const backgroundImage = `data:image/png;base64,${backgroundData.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {wrapText(post.metadata.title, MAX_LINE_LENGTH).map((line, index) => (
          <div
            key={index}
            style={{
              fontSize: 60,
              fontWeight: 'bold',
              color: 'white',
              fontFamily: 'MPlusRounded',
              textAlign: 'center',
              lineHeight: `${LINE_HEIGHT}px`,
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: 'MPlusRounded',
          data: fontData,
          weight: 500,
          style: 'normal',
        },
      ],
    }
  );
}
