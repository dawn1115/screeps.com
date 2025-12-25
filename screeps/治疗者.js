
require('行为扩展');

var 修复者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {


        creep.治愈();

        if(creep.前往旗帜('治疗')){return;}
        
    }
};

module.exports = 修复者模块;