/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            {
                source: '/Saif_Hamdare_Frontend_Developer_2.pdf',
                destination: '/Saif_Hamdare_Frontend_3YOE.pdf',
                permanent: false,
            },
        ];
    },
};

export default nextConfig;
