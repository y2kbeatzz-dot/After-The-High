export default {
 esbuild:{jsx:'automatic'},
 build:{outDir:'dist',lib:{entry:'src/main.tsx',formats:['es'],fileName:()=> 'ath.js',cssFileName:'ath'},rollupOptions:{output:{inlineDynamicImports:true}},minify:'esbuild'},
 define:{'process.env.NODE_ENV':'"production"'}
}
