
const 安全时间 = 30;
const 危险时间 = 5000;

var 逻辑引擎模块 = {

    /** @param {Room} 房间 **/
    run: function(房间) {

        // Memory.rooms['W5S23'].房间模式="额外开采";
        // Memory.rooms['W5S23'].送回房间="W5S22";
        
        // Memory.rooms['W3N6'].房间模式="安全模式";
        // Memory.rooms['W3N6'].送回房间="W3N7";
        
        // Memory.rooms['W4N6'].房间模式="安全模式";
        // Memory.rooms['W4N6'].送回房间="W3N7";
        
        // Memory.rooms['W4N5'].房间模式="安全模式";
        // Memory.rooms['W4N5'].送回房间="W3N5";

        // Memory.rooms['W4N4'].房间模式="安全模式";
        // Memory.rooms['W4N4'].送回房间="W3N4";

        try{if(房间.memory.房间模式==undefined||!房间.memory.房间模式){房间内存初始化(房间);}}
        catch{房间内存初始化(房间);}

        房间内存能量信息更新(房间);
        房间内存link信息更新(房间);
        房间内存实验室信息更新(房间);
        房间内存模式信息更新(房间);

    }
}
module.exports = 逻辑引擎模块;

// 初始化房间内存
function 房间内存初始化(房间){
    房间.memory = { 
        最后攻击时间: 0, 
        房间模式: "安全模式", 
        首次攻击时间: 0 ,
        link : {},
        实验室 : {},
        可用总能量 : 0,
        可存总能量 : 0,
        送回房间 : "W3N7",
    }
}

// 更新房间能量信息
function 房间内存能量信息更新(房间){

    房间.memory.可用总能量 = 房间.energyAvailable;
    房间.memory.可存总能量 = 房间.energyCapacityAvailable;

}

// 更新房间link信息
function 房间内存link信息更新(房间){

    // 定义link数组
    let link数组 = 房间.find(FIND_MY_STRUCTURES, {
        filter: { structureType: STRUCTURE_LINK }
    });
    
    // 遍历link数组
    for (let link名 in link数组) {
        // 使用索引访问当前的link
        let link = link数组[link名];
    
        // 检查link是否靠近存储，如果是，则设置为总控link
        if (房间.storage && link.pos.inRangeTo(房间.storage, 2)) {
            if (房间.memory.link.总控link !== link.id) {
                房间.memory.link.总控link = link.id;
            }
        }
        // 检查link是否靠近控制器，如果是，则设置为升级link
        if (房间.controller && link.pos.inRangeTo(房间.controller, 3)) {
            if (房间.memory.link.升级link !== link.id) {
                房间.memory.link.升级link = link.id;
            }
        }
        // // 检查link是否靠近能量源，如果是，则设置为采集link
        // if (房间.controller && link.pos.f) {
        //     if (房间.memory.link.升级link !== link.id) {
        //         房间.memory.link.升级link = link.id;
        //     }
        // }
    }

}

// 更新房间实验室信息
function 房间内存实验室信息更新(房间){

    找到并存储中心实验室(房间);
    
}

function 找到并存储中心实验室(房间) {
    let 实验室数组 = 房间.find(FIND_MY_STRUCTURES, {
        filter: { structureType: STRUCTURE_LAB }
    });

    let 最大数量 = 0;
    let 最佳实验室 = {};

    // 遍历每个实验室，找出最佳的实验室对
    for (let i = 0; i < 实验室数组.length; i++) {
        for (let j = i + 1; j < 实验室数组.length; j++) {
            const 邻近实验室数量 = 实验室数组.filter(lab => {
                return lab.pos.inRangeTo(实验室数组[i], 2) && lab.pos.inRangeTo(实验室数组[j], 2);
            }).length;

            if (邻近实验室数量 > 最大数量) {
                最大数量 = 邻近实验室数量;
                最佳实验室 = { 底物实验室1: 实验室数组[i].id, 底物实验室2: 实验室数组[j].id };
            }
        }
    }

    // 如果找到了最佳实验室对，存储它们的ID到房间内存
    if (Object.keys(最佳实验室).length > 0) {
        房间.memory.实验室 = {
            底物实验室: 最佳实验室
        };
    }
}


// 更新房间模式信息
function 房间内存模式信息更新(房间){

    //房间防御逻辑
    if (房间.controller && 房间.controller.my) {

        var 事件日志字符串 = 房间.getEventLog(true);
        var 事件日志 = JSON.parse(事件日志字符串);
        var 攻击事件 = 事件日志.filter(事件 => 事件.event === EVENT_ATTACK);
    
        if (攻击事件.length > 0) {
            房间.memory.最后攻击时间 = Game.time; // 更新最后攻击时间
            if (房间.memory.房间模式 !== '防御模式') {
                房间.memory.房间模式 = '防御模式';
                房间.memory.首次攻击时间 = Game.time;
                //用于向账户发送受击消息，暂时被注释
                //Game.notify('tick ' + Game.time + ' 房间 ' + 房间.name + ' 检测到攻击事件！');
            }
        } else if ((Game.time - 房间.memory.最后攻击时间) > 安全时间) {
            // 如果从上次攻击事件后已过足够时间，则将房间模式设置为“安全模式”
            房间.memory.房间模式 = "安全模式";
        }
    
        // // 如果已在防御模式下太久且安全模式冷却结束，尝试启动游戏的安全模式
        // if (房间.memory.房间模式 === '防御模式' && (Game.time - 房间.memory.首次攻击时间) > 危险时间) {
        //     if (房间.controller.safeModeAvailable > 0 && !房间.controller.safeModeCooldown) {
        //         房间.controller.activateSafeMode();
        //         房间.memory.房间模式 = "游戏安全模式"; // 更新为游戏的安全模式状态
        //         Game.notify('tick ' + Game.time + ' 房间 ' + 房间.name + ' 启动了游戏安全模式！');
        //     }
        // }
    }

}
