import next from 'eslint-config-next/core-web-vitals';

const config = [
  ...next,
  {
    rules: {
      // This site is a static export with `images: { unoptimized: true }`, so
      // next/image has no optimisation to do and only adds a runtime. Plain
      // <img> is the deliberate choice here.
      '@next/next/no-img-element': 'off'
    }
  }
];

export default config;
