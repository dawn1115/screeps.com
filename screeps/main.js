
const CPU检测 = '关';

//调用四个引擎
var 自动生成模块 = require('生成引擎');
var 逻辑引擎模块 = require('逻辑引擎');
var 交易引擎模块 = require('交易引擎');
var 驱动引擎模块 = require('驱动引擎');

//游戏主函数
module.exports.loop = function () {

    if(CPU检测=='开') var 总CPU检测起点=Game.cpu.getUsed();

    //执行检测
    if(Game.time%20==0){

        console.log(Game.time);

        //在 CPU点数 够多时用 10000 CPU点数 换 1个 pixel 资源。
        console.log("cpu池: ",Game.cpu.bucket);

        if(Game.cpu.bucket >= 10000) {

            console.log('时用 10000 CPU点数 换 1个 pixel 资源。');

            Game.cpu.generatePixel();

        }

    }
    //去除已经死亡的creep的内存
    for(var name in Memory.creeps) {if(!Game.creeps[name]) {delete Memory.creeps[name];}}

    if(CPU检测=='开') var 总驱动CPU检测起点=Game.cpu.getUsed();

    //驱动总引擎
    try {驱动引擎模块.总驱动();} catch (错误) {console.log("房间:",房间,'：驱动引擎模块总驱动出错: ', 错误);}

    if(CPU检测=='开') {
        var 总驱动CPU检测终点=Game.cpu.getUsed();

        var 总驱动cpu开销=总驱动CPU检测终点-总驱动CPU检测起点

        console.log('总驱动cpu开销:',总驱动cpu开销);
    }

    //遍历所有房间
    for(var 房间名 in Game.rooms){

        if(CPU检测=='开') var 房间CPU检测起点=Game.cpu.getUsed();

        //通过 房间名 获得对应的 房间 对象
        var 房间 = Game.rooms[房间名];
        
        //驱动所有引擎
        try {逻辑引擎模块.run(房间);} catch (错误) {console.log("房间:",房间,'：逻辑引擎模块出错: ', 错误.stack);}
        try {自动生成模块.run(房间);} catch (错误) {console.log("房间:",房间,'：自动生成模块出错: ', 错误.stack);}
        try {交易引擎模块.run(房间);} catch (错误) {console.log("房间:",房间,'：交易引擎模块出错: ', 错误.stack);}
        try {驱动引擎模块.run(房间);} catch (错误) {console.log("房间:",房间,'：驱动引擎模块出错: ', 错误.stack);}


        if(CPU检测=='开') {
            var 房间CPU检测终点=Game.cpu.getUsed();

            var 房间cpu开销=房间CPU检测终点-房间CPU检测起点
        
            console.log(房间,'房间cpu开销:',房间cpu开销);
        }
        
    }
    if(CPU检测=='开') {
        var 总CPU检测终点=Game.cpu.getUsed();

        var 总cpu开销=总CPU检测终点-总CPU检测起点

        console.log('总cpu开销:',总cpu开销);
    }
}