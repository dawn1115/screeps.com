
require('行为扩展');

var 攻击者模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {
        
        if(creep.前往旗帜('集合')){return;}
        
        if(creep.前往旗帜('治疗')){return;}// 早期返回，防止执行下面的攻击逻辑

        if(creep.前往旗帜('攻击')){return;} // 早期返回，防止执行下面的攻击逻辑、

        攻击目标=设定目标();
        
        if(攻击目标) {creep.攻击(攻击目标)}

        if(!攻击目标){creep.前往旗帜('攻击');}

    }
}

module.exports = 攻击者模块;

/** @param {Creep} creep **/
function 设定目标(creep){
    
    var 攻击目标 = null;
    if(!攻击目标){攻击目标=creep.设定攻击目标为敌人creep()}
    if(!攻击目标){攻击目标=creep.设定攻击目标为攻击旗帜位置建筑()}
    if(!攻击目标){攻击目标=creep.设定攻击目标为敌人拓展()}
    if(!攻击目标){攻击目标=creep.设定攻击目标为敌人建筑()}
    if(!攻击目标){攻击目标=creep.设定攻击目标为敌人塔()}
    return 攻击目标;
}
