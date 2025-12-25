
require('行为扩展');

var 建造者模块 = {
    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.闪避()){return;}
        
        if(creep.前往所属房间()){return;}

        creep.工作状态判断();

        if(creep.memory.状态=="获取") {获取(creep);return;}

	    if(creep.memory.状态=="工作") {工作(creep);return;}

    }
};
module.exports = 建造者模块;

/** @param {Creep} creep **/
function 获取(creep){

    delete creep.memory.目标;

    if(creep.从掉落资源拿取能量()){return;}

    if(creep.从最近能量节点拿取()){return;}

}

/** @param {Creep} creep **/
function 工作(creep){

    if (!creep.memory.目标) { creep.memory.目标=creep.设定送回目标为母巢扩展(); }

    if (!creep.memory.目标) { creep.memory.目标=creep.设定送回目标为塔(); }

    if (!creep.memory.目标) { creep.memory.目标=creep.设定送回目标为实验室(); }
        
    if ( creep.memory.目标) { creep.送回到目标(); }

}