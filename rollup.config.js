import dts from "rollup-plugin-dts";

// tsc compiles src/ to build/ first; rollup only bundles that output.
const config = [
  {
    input: 'build/index.js',
    output: [{
      file: './dist/mailer.mjs',
      format: 'esm',
      sourcemap: true,
    },{
      file: './dist/mailer.cjs',
      format: 'cjs',
      sourcemap: true,
    }],
    external: ['nodemailer'],
  }, {
    input: 'build/index.d.ts',
    output: {
      file: './dist/mailer.d.ts',
      format: 'cjs'
    },
    plugins: [dts()]
  }
];
export default config;
