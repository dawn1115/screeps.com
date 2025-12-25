
require('行为扩展');

var 预订者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.闪避()){return;}

        if(creep.前往所属房间()){return;}

        if(creep.预订()){return;}
        
    }
};

module.exports = 预订者模块;