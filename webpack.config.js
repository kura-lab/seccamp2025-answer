/*
 * @license
 * Copyright 2023 Google Inc. All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License
 */
import sass from 'sass';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  //entry: {
  //  'components-bundle': './public/components.js',
  //  //'styles-bundle': './public/style.scss',
  //},
  //mode: 'production',
  //output: {
  //  //filename: '[name].js',
  //},
  entry: './public/components.js',
  mode: 'production',
  output: {
    filename: 'components-bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.json$/,
        type: 'javascript/auto',
        use: ['json-loader'],
      },
      {
        test: /\.scss$/,
        use: [
          // {
          //   loader: 'file-loader',
          //   options: {
          //     name: 'bundle.css',
          //   },
          // },
          { loader: MiniCssExtractPlugin.loader },
          { loader: 'css-loader' },
          {
            loader: 'sass-loader',
            //options: {
            //  implementation: sass,
            //  webpackImporter: false,
            //  sassOptions: {
            //    includePaths: ['./node_modules'],
            //  },
            //},
          },
        ],
      },
      {
        test: /components\.js$/,
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      //filename: '[name].css',
      filename: 'styles-bundle.css',
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'public/'),
    },
  },
};
