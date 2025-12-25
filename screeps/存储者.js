
require('行为扩展');

var 存储者模块 = {
    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.闪避()){return;}

        creep.工作状态判断()
        
        if(creep.memory.状态=="获取") {获取(creep);return;}

	    if(creep.memory.状态=="工作") {工作(creep);return;}

    }
};
module.exports = 存储者模块;

/** @param {Creep} creep **/
function 获取(creep){

    delete creep.memory.目标;

    if(creep.从墓碑拿取()){return;}

    if(creep.从掉落资源拿取()){return;}

    creep.分配容器();
    
    if(creep.从指定容器拿取()){return;}

}

/** @param {Creep} creep **/
function 工作(creep){

    if( creep.送回到指定房间仓库()){return;}
    
    if (creep.送回到仓库() ){return;}

    if (!creep.memory.目标) { creep.memory.目标=creep.设定送回目标为塔(); }

    if (!creep.memory.目标) { creep.memory.目标=creep.设定送回目标为母巢扩展(); }

    if (!creep.memory.目标) { creep.memory.目标=creep.设定送回目标为实验室(); }
        
    if ( creep.memory.目标) { creep.送回到目标(); }

}