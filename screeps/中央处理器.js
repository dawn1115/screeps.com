
const 升级启用限度=20*1000;
const 存放启用限度=500;

var 中央处理器模块 = {

/** @param {Creep} creep **/
    run: function(creep) {

        if(前往所属房间(creep)){return;}

        if(前往指定位置(creep)){return;}

        if(!creep.memory.任务){中央处理器通用任务(creep)}
        if(!creep.memory.任务){中央处理器特属任务(creep)}

        if(creep.memory.任务){完成任务(creep)}

    }
};

module.exports = 中央处理器模块;

/** @param {Creep} creep **/
function 中央处理器通用任务(creep){

    var 仓库 = creep.room.storage;
    var 总控link = Game.getObjectById(creep.room.memory.link.总控link);

    if(总控link.store[RESOURCE_ENERGY]<400){
        creep.memory.任务={};
        creep.memory.任务.源='仓库';
        creep.memory.任务.目的='总控link';
        creep.memory.任务.资源类型=RESOURCE_ENERGY;
        creep.memory.任务.资源数量=500-总控link.store[RESOURCE_ENERGY];
    }

    if(总控link.store[RESOURCE_ENERGY]>500){
        creep.memory.任务={};
        creep.memory.任务.源='总控link';
        creep.memory.任务.目的='仓库';
        creep.memory.任务.资源类型=RESOURCE_ENERGY;
        creep.memory.任务.资源数量=总控link.store[RESOURCE_ENERGY]-400;
    }

}

function 中央处理器特属任务(creep){
    switch(creep.memory.所属房间){
        case 'W3N7':W3N7中央处理器任务(creep);break;
        case 'W3N5':W3N5中央处理器任务(creep);break;
        case 'W3N4':W3N4中央处理器任务(creep);break;
    }
}

function W3N7中央处理器任务(creep){

}

function W3N5中央处理器任务(creep){
    creep.memory.任务={};
    creep.memory.任务.源='终端';
    creep.memory.任务.目的='仓库';
    creep.memory.任务.资源类型=RESOURCE_ENERGY;
}

function W3N4中央处理器任务(creep){
    
}

/** @param {Creep} creep **/
function 完成任务(creep){

    if(!creep.memory.状态){creep.memory.状态='任务已结束'}
    var 源=得到对象(creep,creep.memory.任务.源);
    var 目的=得到对象(creep,creep.memory.任务.目的);
    var 资源类型 = creep.memory.任务.资源类型;
    var 资源数量 = creep.memory.任务.资源数量;
    creep.say(creep.memory.状态);
    if(creep.memory.状态=='任务已结束'){

        creep.withdraw(源, 资源类型);
        creep.memory.状态='已拿取'
        return;

    }
    if(creep.memory.状态=='已拿取'){

        creep.transfer(目的, 资源类型);
        creep.memory.状态='已存放'
        return;

    }
    if(creep.memory.状态=='已存放'){

        if(creep.store[资源类型]!=0){
            var 仓库 = creep.room.storage;
            creep.transfer(仓库, 资源类型,资源数量);
            console.log('任务：',creep.name," 存放到 ",creep.memory.任务.目的," ",资源数量," ",资源类型,"失败",", 目的已满。请查看",creep.room.name,"中央处理器");
        }

        delete creep.memory.任务;

        creep.memory.状态='任务已结束'

        return;

    }

}

function 得到对象(creep,内存信息){

    switch(内存信息){
        case '仓库':return creep.room.storage;
        case '终端':return creep.room.terminal;
        case '总控link':return Game.getObjectById(creep.room.memory.link.总控link);
    }

}

function 前往所属房间(creep){
    if( creep.room.name !== creep.memory.所属房间) {
        creep.moveTo(new RoomPosition(25,25,creep.memory.所属房间), {visualizePathStyle: {stroke: COLOR_YELLOW}});
        return true;
    }
    return false;
}

function 前往指定位置(creep){
    var 仓库 = creep.room.storage;
    if (creep.pos.x!=仓库.pos.x+1||creep.pos.y!=仓库.pos.y) {
        creep.moveTo(仓库.pos.x+1,仓库.pos.y)
    }
}
