
require('行为扩展');

var 消耗者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {
        
        creep.治愈();

        creep.战斗状态判断();

        if(creep.memory.状态 == "战斗"){creep.前往旗帜('消耗')}

        if(creep.memory.状态 == "治疗"){creep.前往旗帜('治疗')}

    }
};

module.exports = 消耗者模块;