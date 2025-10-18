/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'github.com',
          port: '',
          pathname: '/**',
        },
      ],
    },
    env: {
      Project_URL:"https://brtirviekaxoefhbtymm.supabase.co",
      API_Key:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJydGlydmlla2F4b2VmaGJ0eW1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTg4MTUzNjcsImV4cCI6MjAzNDM5MTM2N30.ANgeQasyMdg-gPB0f9fSoIKIhXwiqL23cxCUtX9nwWs"
    },
  };

export default nextConfig