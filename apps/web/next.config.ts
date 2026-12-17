import type { NextConfig } from 'next';
const config: NextConfig = { transpilePackages: ['@meterline/validators','@meterline/model-catalog','@meterline/cost-engine','@meterline/database'] };
export default config;
