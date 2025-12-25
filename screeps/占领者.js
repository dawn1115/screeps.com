
require('行为扩展');

var 占领者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.前往旗帜('占领')){return;}

        creep.占领();
        
    }
};

module.exports = 占领者模块;