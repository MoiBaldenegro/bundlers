const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");

 const htmlWebpackPlugin = new HtmlWebpackPlugin({
    template: path.resolve(__dirname, "src/index.html")
 })

const rulesForJS = 
    [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/preset-env", ["@babel/preset-react", {
                            runtime: "automatic"
                        }]]
                    }
                }
            }
        ]

const rulesForCSS =
    [
        { 
            test: /\.css$/,
            use: ["style-loader", "css-loader"]
        }
    ]
    

module.exports = (env, args) => {

    const isProduction = args.mode === "production";

    return {
    output: {
        path: path.resolve(__dirname, "build"),
        filename: isProduction ? "[name].[contenthash].js" : "[name].js",
        clean: true
    },
    module: {
        rules: [...rulesForJS, ...rulesForCSS]
    },
    plugins: [
        htmlWebpackPlugin
    ],
    devServer: {
        open: true,
        hot: true,
        port: 3000
    },
    devtool: "source-map"
}
}