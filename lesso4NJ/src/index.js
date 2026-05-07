// npm install --save-dev webpack webpack-cli
// npx webpack      // (dist created)

// npm install bable-loader
// delete type in package json
//npm install --save-dev html-webpack-plugin
// npm install --save-dev clean-webpack-plugin

//  "scripts": {
 //   "dev": "npx webpack --mode development",
   // "build": "npx webpack --mode production"
  //},



//npm install --save-dev style-loader
//npm install --save-dev css-loader

//npm install --save xml-loader
//npm install --save-dev csv-loader
// npm install image-webpack-loader --save-dev
// npm install jquery



import Product from "./product";
import './assets/fonts.css'
import './styles/style.css';
import './assets/jTest'
import json from './assets/json.json'
import xml from './assets/data.xml'
import csv from './assets/data.csv'
import png from './assets/image.png'


 
const product = new Product("Apple", 1.99);
 
console.log('JSON', json)
console.log('XML', xml)
console.log('CSV', csv)
console.log("PNG", png)
console.log('Product: ', product.toString());