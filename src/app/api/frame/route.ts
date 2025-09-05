import { NextRequest, NextResponse } from 'next/server';
import type { FrameRequest } from '@/types';

export async function GET() {
  // Return the initial frame metadata
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>RightsGuard - Know Your Rights</title>
        
        <!-- Frame metadata -->
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:title" content="RightsGuard - Know Your Rights" />
        <meta property="fc:frame:description" content="Instant access to rights information during police interactions" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/og" />
        <meta property="fc:frame:image:aspect_ratio" content="1.91:1" />
        
        <!-- Frame buttons -->
        <meta property="fc:frame:button:1" content="Get Rights Info" />
        <meta property="fc:frame:button:1:action" content="post" />
        <meta property="fc:frame:button:1:target" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/rights" />
        
        <meta property="fc:frame:button:2" content="Start Recording" />
        <meta property="fc:frame:button:2:action" content="post" />
        <meta property="fc:frame:button:2:target" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/record" />
        
        <meta property="fc:frame:button:3" content="View Scripts" />
        <meta property="fc:frame:button:3:action" content="post" />
        <meta property="fc:frame:button:3:target" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/scripts" />
        
        <meta property="fc:frame:button:4" content="Open App" />
        <meta property="fc:frame:button:4:action" content="link" />
        <meta property="fc:frame:button:4:target" content="${process.env.NEXT_PUBLIC_APP_URL}" />
        
        <!-- Open Graph metadata -->
        <meta property="og:title" content="RightsGuard - Know Your Rights" />
        <meta property="og:description" content="Instant access to rights information during police interactions" />
        <meta property="og:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/og" />
        <meta property="og:url" content="${process.env.NEXT_PUBLIC_APP_URL}" />
        <meta property="og:type" content="website" />
        
        <!-- Twitter metadata -->
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="RightsGuard - Know Your Rights" />
        <meta name="twitter:description" content="Instant access to rights information during police interactions" />
        <meta name="twitter:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/og" />
      </head>
      <body>
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: system-ui, sans-serif; background: hsl(225 12% 95%); color: hsl(220 10% 15%);">
          <div style="text-align: center; max-width: 400px; padding: 2rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🛡️</div>
            <h1 style="font-size: 2rem; font-weight: bold; margin-bottom: 1rem; color: hsl(220 10% 15%);">RightsGuard</h1>
            <p style="font-size: 1.125rem; color: hsl(220 10% 35%); margin-bottom: 2rem;">Know your rights, every time.</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="display: inline-block; background: hsl(140 60% 50%); color: white; padding: 0.75rem 2rem; border-radius: 0.5rem; text-decoration: none; font-weight: 500;">Open App</a>
          </div>
        </div>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as FrameRequest;
    const { buttonIndex } = body.untrustedData;

    // Handle different button actions
    switch (buttonIndex) {
      case 1:
        // Get Rights Info - redirect to rights guide
        return NextResponse.redirect(new URL('/api/frame/rights', request.url));
      
      case 2:
        // Start Recording - redirect to recording interface
        return NextResponse.redirect(new URL('/api/frame/record', request.url));
      
      case 3:
        // View Scripts - redirect to scripts
        return NextResponse.redirect(new URL('/api/frame/scripts', request.url));
      
      case 4:
        // Open App - redirect to main app
        return NextResponse.redirect(new URL('/', request.url));
      
      default:
        // Default action - redirect to main app
        return NextResponse.redirect(new URL('/', request.url));
    }
  } catch (error) {
    console.error('Frame POST error:', error);
    return NextResponse.json({ error: 'Invalid frame request' }, { status: 400 });
  }
}
