const CPU检测 = '关';
var 采集者模块 = require('采集者');//
var 建造者模块 = require('建造者');//
var 存储者模块 = require('存储者');//

var 升级者模块 = require('升级者');//
var 搬运者模块 = require('搬运者');//
var 采矿者模块 = require('采矿者');//

var 监守者模块 = require('监守者');//
var 预订者模块 = require('预订者');//

var 攻击者模块 = require('攻击者');//
var 治疗者模块 = require('治疗者');//
var 消耗者模块 = require('消耗者');//
var 侦察者模块 = require('侦察者');//
var 占领者模块 = require('占领者');//

var 中央处理器模块 = require('中央处理器');//

var 塔模块 = require('塔');//
var link模块 = require('link');//
var 终端模块 = require('终端');//

//所属角色->所属模块 查询表
const 角色模块 = {

    '采集者': 采集者模块,
    '建造者': 建造者模块,
    '存储者': 存储者模块,

    '升级者': 升级者模块,
    '搬运者': 搬运者模块,
    '采矿者': 采矿者模块,
    
    '监守者': 监守者模块,
    '预订者': 预订者模块,

    '攻击者': 攻击者模块,
    '治疗者': 治疗者模块,
    '消耗者': 消耗者模块,
    '侦察者': 侦察者模块,
    '占领者': 占领者模块,
    
    '中央处理器': 中央处理器模块,
}

var 驱动引擎模块 = {
    /** @param {Room} 房间 **/

    //以房间为单位驱动
    run: function(房间) {

        if (CPU检测=='开') var CPU检测起点=Game.cpu.getUsed();

        try {塔驱动(房间);} catch (错误) {console.log('塔模块出错:', 错误.stack);}
    
        if (CPU检测=='开') {
            var CPU检测终点=Game.cpu.getUsed();
        
            var cpu开销=CPU检测终点-CPU检测起点
        
            console.log(房间.name,'塔cpu开销:',cpu开销);
        }

        if (CPU检测=='开') var CPU检测起点=Game.cpu.getUsed();

        try {link驱动(房间);} catch (错误) {console.log('link模块出错:', 错误.stack);}
    
        if (CPU检测=='开') {
            var CPU检测终点=Game.cpu.getUsed();
        
            var cpu开销=CPU检测终点-CPU检测起点
        
            console.log(房间.name,'link cpu开销:',cpu开销);
        }

    },

    //总体驱动
    总驱动: function(){


        if (CPU检测=='开') var creep驱动CPU检测起点=Game.cpu.getUsed();

        try {creep驱动();} catch (错误) {console.log('creep驱动模块出错:', 错误.stack);}
    
        if (CPU检测=='开') {
            var creep驱动CPU检测终点=Game.cpu.getUsed();
        
            var creep驱动cpu开销=creep驱动CPU检测终点-creep驱动CPU检测起点
        
            console.log('creep驱动cpu开销:',creep驱动cpu开销);
        }


        if (CPU检测=='开') var CPU检测起点=Game.cpu.getUsed();

        try {终端驱动();} catch (错误) {console.log('终端模块出错:', 错误.stack);}
    
        if (CPU检测=='开') {
            var CPU检测终点=Game.cpu.getUsed();
        
            var cpu开销=CPU检测终点-CPU检测起点
        
            console.log('终端cpu开销:',cpu开销);
        }

    } 
    
};

//驱动所有creep
function 终端驱动 (){

    终端模块.run();

}

//驱动所有creep
function creep驱动 (){

    for(var creep名 in Game.creeps) {
        
        if (CPU检测=='开') var CPU检测起点=Game.cpu.getUsed();

        var creep = Game.creeps[creep名];
        var 角色 = creep.memory.所属角色;
        var 模块 = 角色模块[角色];

        if(模块) {try {模块.run(creep);} catch (错误) {console.log(角色 + creep名 + '模块出错:', 错误.stack);}}
    
        if (CPU检测=='开') {
            
            var CPU检测终点=Game.cpu.getUsed();
    
            var cpu开销=CPU检测终点-CPU检测起点
    
            console.log(creep.name,'creep cpu开销:',cpu开销);
        
        }
    }
}

//驱动所有塔
function 塔驱动 (房间){

    var 塔数组 = 房间.find(FIND_MY_STRUCTURES, {filter: { structureType: STRUCTURE_TOWER }});    

    for(let 塔 of 塔数组){塔模块.run(塔);}

}

//驱动所有link
function link驱动 (房间){

    link模块.run(房间);

}

module.exports = 驱动引擎模块;
