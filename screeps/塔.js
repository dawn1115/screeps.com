const 盟友数组 = ['Iname','YCQ0'];

const 自动修复启用百分比=0.3
const 自动修复启用距离=40
const 自动修复启用血量=10*1000
const 自动修复护盾启用血量=50*1000

var 塔模块 = {

/** @param {StructureTower} 塔 **/
    run: function(塔) {

        if(塔.room.memory.房间模式=="防御模式") {自动攻击(塔)}

        if(塔.room.memory.房间模式=="安全模式") {自动修复(塔)}

    }
}

module.exports = 塔模块;
function 自动攻击(塔) {
    var 敌人screep数组 = 塔.room.find(FIND_HOSTILE_CREEPS, {
        filter: function(敌人Creep) {
            // 确认该敌人Creep的用户名不在盟友列表中
            return !盟友数组.includes(敌人Creep.owner.username);
        }
    });   
    
    if (敌人screep数组.length>0) {
        var 最多修复部件敌人 = null;
        var 最高修复部件数量 = 0;

        for (var i = 0; i < 敌人screep数组.length; i++) {
            var 当前敌人 = 敌人screep数组[i];
            var 修复部件数量 = 当前敌人.getActiveBodyparts(HEAL);

            if (修复部件数量 >= 最高修复部件数量) {
                最高修复部件数量 = 修复部件数量;
                最多修复部件敌人 = 当前敌人;
            }
        }

        if (最多修复部件敌人) {
            塔.attack(最多修复部件敌人);
        }
    }
}


function 自动修复(塔){
    if (塔.store[RESOURCE_ENERGY] > 塔.store.getCapacity(RESOURCE_ENERGY) * 自动修复启用百分比) {

        if (!需修复建筑) {
            var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
                filter: (结构) => 结构.structureType == STRUCTURE_RAMPART&&
                结构.hits<=自动修复护盾启用血量
            });
        }
        // var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
        //     filter: function ( 对象 )  {//你需要判断这个对象是不是你需要的对象
        //         if(对象.属性==我想要的){//判断是不是需要的
        //             return true;//返回 真 表明需要这个对象
        //         }
        //         else {
        //             return false;//返回 假 表明不需要这个对象（最后find到的数组里面也就没有这个对象）
        //         }
        //     }
        // }
        // var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
        //     filter: function ( 对象 )  {//你需要判断这个对象是不是你需要的对象
        //         return 对象.属性==我想要的;//因为if的判断结果和返回值就是对应的，所以可以直接返回判断语句的判断结果
        //     }
        // }
        // var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
        //     filter: (对象) => 对象.属性 == 我想要的//这个时候可以直接用箭头函数简写为这种形式
        // }
        if (!需修复建筑) {
            var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
                filter: (结构) => 结构.hits < 结构.hitsMax && 
                塔.pos.getRangeTo(结构) <= 自动修复启用距离 &&
                结构.hits<=自动修复启用血量
            });
        }

        if (需修复建筑) {
            塔.repair(需修复建筑);
        }
    }
}
