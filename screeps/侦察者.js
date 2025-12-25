
require('行为扩展');

var 侦察者模块 = {
    /** @param {Creep} creep **/
    run: function(creep) {

        creep.前往旗帜('侦查');

    }
};

module.exports = 侦察者模块;    