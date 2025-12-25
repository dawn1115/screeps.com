
require('行为扩展');

var 监守者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {

        if(creep.前往所属房间()){return;}

        creep.战斗状态判断();

        if(creep.memory.状态 == "战斗"){战斗(creep);}
            
        if(creep.memory.状态 == "治疗"){治疗(creep);}

    }
};

module.exports = 监守者模块;

/** @param {Creep} creep **/
function 战斗(creep){

    var 敌人=creep.寻敌();
    if (敌人) { creep.攻击(敌人); }
    else{creep.防御即将诞生敌人();}

}

/** @param {Creep} creep **/
function 治疗(creep){
    creep.闪避();
    creep.治疗();
}