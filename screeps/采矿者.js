
require('行为扩展');

var 采矿者模块 = {
    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.闪避()){return;}
        
        if(creep.前往所属房间()){return;}

        creep.工作状态判断();

        if(creep.memory.状态=="获取") {获取(creep);return;}

	    if(creep.memory.状态=="工作") {工作(creep);return;}

    }
};
module.exports = 采矿者模块;

/** @param {Creep} creep **/
function 获取(creep){

    creep.采集矿藏();

}

/** @param {Creep} creep **/
function 工作(creep){

    if( creep.送回到指定房间仓库()){return;}
    
    if (creep.送回到仓库() ){return;}

}