const path = require('path');
 
const HtmlWebpackPlugin = require("html-webpack-plugin"); // automatically creates an HTML file and injects your bundled JS scripts into it.
const { CleanWebpackPlugin } = require('clean-webpack-plugin');// clears the dist folder before every build

const webpack = require('webpack');

module.exports = {
    context: path.resolve(__dirname, 'src'),
    mode: 'development',
    entry: {
        main: './index.js',
        analitics: './analitics.js',
    },
    output: {
        filename: '[name].[contenthash].main.js',
        path: path.resolve(__dirname, 'dist')
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './index.html',
                filename: 'index2.html',
                title: 'Custom template',
                meta: {
                    description: 'Custom description'
                }
        }),
        new CleanWebpackPlugin(),

        new webpack.ProvidePlugin({
            $: 'jquery',
            jQuery: 'jquery'
    })
    ],
    module: { // tells webpack how to handle different file types.
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            {
              test: /\.xml$/,
              use: ['xml-loader']
            },
             {
              test: /\.csv$/,
              use: ['csv-loader']
            },
            {
  test: /\.(gif|png|jpe?g|svg)$/i,
  type: 'asset/resource',
},
 {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: 'asset/resource',
        generator: {
          filename: 'fonts/[name][ext]'
        }
      }
        ]
    }
};