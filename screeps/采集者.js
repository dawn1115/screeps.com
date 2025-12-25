
require('行为扩展');

//负责对房间内能量源进行采集
var 采集者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.闪避()){return}

        if(creep.前往所属房间()){return;}

        if (!creep.memory.能量源编号){creep.分配能量源();}

        if (creep.memory.能量源编号) {采集(creep);}

    }
};
module.exports = 采集者模块;

/** @param {Creep} creep **/
function 采集(creep){

    if(creep.采集到采集link()){return;}

    if(creep.容器上采集()){return;}

    if(creep.采集()){return;}

}
