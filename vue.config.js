const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: [
    'vuetify'
  ],
  configureWebpack: {
    // Bezopasna upozorenja novijeg webpacka za <style> blokove u .vue datotekama
    ignoreWarnings: [/export 'default' \(imported as 'style0'\) was not found/],
    // Ne upozoravaj na veličinu bundlea (Vuetify je velik, to je očekivano)
    performance: { hints: false }
  }
})
