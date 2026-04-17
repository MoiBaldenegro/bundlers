const jsRules = [{
            test: /\.js$/,
            exclude: /node_modules/,
            use: {
                loader: "babel-loader",
                options: {
                    presets: ["@babel/preset-react"]
                }
            }
        }];

    const htmlWebpackPlugin = new (require("html-webpack-plugin"))({
            template: "./src/index.html",
        });

module.exports = {
    output:{
        filename: "bundle.[contenthash].js"
    },
    module:{
        rules: jsRules
    },
    plugins: [
        htmlWebpackPlugin
    ]
}