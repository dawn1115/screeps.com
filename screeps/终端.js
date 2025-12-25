var 终端模块 = {

    /** @param {Creep} creep **/
    run: function(creep) {

    }
};

module.exports = 终端模块;

function 发送所有资源(发送房间名,目标房间名,消息=""){
    var 发送终端=Game.rooms[发送房间名].terminal;
    for(var 资源类型 in 发送终端.store) {
        var 资源数量 = 发送终端.store.getUsedCapacity(资源类型);
        if(资源类型==RESOURCE_ENERGY){
            发送终端.send(资源类型, 资源数量/2, 目标房间名,消息);
        }
        else{
            发送终端.send(资源类型, 资源数量, 目标房间名,消息);
        }
    }
}