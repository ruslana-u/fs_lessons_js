const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CssMinimizerWebpackPlugin = require('css-minimizer-webpack-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const EslintWebpackPlugin = require('eslint-webpack-plugin')
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')

const isDev = process.env.NODE_ENV !== 'production';

const filename = (ext) => isDev ? `[name].${ext}` : `[name].[contenthash].${ext}`;

const styleLoaders = (extraLoader) => {
  const loaders = [isDev ? 'style-loader' : MiniCssExtractPlugin.loader, 'css-loader'];
  if (extraLoader) {
    loaders.push(extraLoader);
  }
  return loaders;
}

module.exports = {
  mode: isDev ? 'development' : 'production',
  entry: {
    main: './src/index.js',
    stat: './src/statistics.ts'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: filename('js'),
    clean: true
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  devServer: {
    port: 4200,
    open: true,
    hot: true
  },
  devtool: isDev ? 'source-map' : false,
  optimization: {
    splitChunks: {
      chunks: 'all'
    },
    minimizer: [
      new TerserPlugin(),
      new CssMinimizerWebpackPlugin()
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    }),
    new MiniCssExtractPlugin({
      filename: filename('css')
    }),
    new EslintWebpackPlugin({
      extensions: ['js'],
      fix: true
    }),
    new BundleAnalyzerPlugin({
      analyzerMode: 'static',
      openAnalyzer: true,
      reportFilename: 'report.html'
    })
  ],
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      },
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-typescript']
          }
        }
      },
      {
        test: /\.css$/i,
        use: styleLoaders()
      },
      {
        test: /\.less$/i,
        use: styleLoaders('less-loader')
      },
      {
        test: /\.s[ac]ss$/i,
        use: styleLoaders('sass-loader')
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'img/[name].[hash][ext]'
        }
      },
      {
        test: /\.(woff2?|ttf|eot)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'fonts/[name].[hash][ext]'
        }
      }
    ]
  }
}