/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "webcademy.ru",
			}
		]
	},
  	reactCompiler: true,
};

export default nextConfig;
