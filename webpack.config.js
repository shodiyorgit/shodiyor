const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
    mode: 'development',
    entry:{
        main: path.resolve(__dirname, 'src/Js/main.mjs'),
        about: path.resolve(__dirname, 'src/Js/about.mjs'),
    },
    output:{
        path: path.resolve(__dirname, 'public'),
        filename: '[name][contenthash].js' ,
        clean: true 

    },

  
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
    ],
  },

  devServer: {
 static:{
directory: path.resolve(__dirname, 'public')
 },
 port: 3000,
 open: true,
 hot: true,
 compress: true,
 historyApiFallback: true,
  },
    plugins: [
        new HtmlWebpackPlugin({
            title: "Countries | Home ",
            template: './src/temp.html',
            filename: 'index.html',
            chunks: ['main']
        }),
          new HtmlWebpackPlugin({
            title: "Countries | About ",
            template: './src/pages/tempAbout.html',
            filename: 'about.html',
            chunks: ['about']
        }),
        new MiniCssExtractPlugin(),
     ]
}