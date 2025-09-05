import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get('title') || 'RightsGuard';
    const description = searchParams.get('description') || 'Know your rights, every time.';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'hsl(225 12% 95%)',
            fontSize: 32,
            fontWeight: 600,
          }}
        >
          {/* Background gradient */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, hsl(225 12% 95%) 0%, hsl(225 12% 100%) 100%)',
            }}
          />
          
          {/* Content */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              zIndex: 1,
              padding: '40px',
            }}
          >
            {/* Shield icon */}
            <div
              style={{
                fontSize: '120px',
                marginBottom: '20px',
              }}
            >
              🛡️
            </div>
            
            {/* Title */}
            <div
              style={{
                fontSize: '64px',
                fontWeight: 'bold',
                color: 'hsl(220 10% 15%)',
                marginBottom: '16px',
                lineHeight: 1.2,
              }}
            >
              {title}
            </div>
            
            {/* Description */}
            <div
              style={{
                fontSize: '32px',
                color: 'hsl(220 10% 35%)',
                marginBottom: '40px',
                maxWidth: '800px',
                lineHeight: 1.4,
              }}
            >
              {description}
            </div>
            
            {/* Features */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '60px',
                fontSize: '24px',
                color: 'hsl(220 10% 35%)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div style={{ fontSize: '40px' }}>📍</div>
                <div>State-Specific</div>
              </div>
              
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div style={{ fontSize: '40px' }}>🎥</div>
                <div>One-Tap Record</div>
              </div>
              
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div style={{ fontSize: '40px' }}>💬</div>
                <div>Smart Scripts</div>
              </div>
            </div>
          </div>
          
          {/* Accent border */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '8px',
              background: 'hsl(140 60% 50%)',
            }}
          />
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (error) {
    console.error('OG image generation error:', error);
    
    // Fallback image
    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'hsl(225 12% 95%)',
            fontSize: 64,
            fontWeight: 'bold',
            color: 'hsl(220 10% 15%)',
          }}
        >
          <div style={{ fontSize: '120px', marginBottom: '20px' }}>🛡️</div>
          <div>RightsGuard</div>
          <div style={{ fontSize: '32px', fontWeight: 'normal', color: 'hsl(220 10% 35%)', marginTop: '16px' }}>
            Know your rights, every time.
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  }
}

