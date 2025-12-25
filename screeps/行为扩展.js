
// //导入全局变量
// import { 

//     盟友数组, 

//     creep前往治疗的当前血量百分比, 
//     creep前往攻击的当前血量百分比,
//     creep防御即将诞生敌人范围,

//     防御塔自动修复启用能量百分比,
//     防御塔自动修复启用距离,
//     防御塔自动修复启用血量,
//     防御塔自动修复护盾启用血量

// } from '控制台';

//creep行为扩展

 const 盟友数组 = ['Iname','YCQ0'];
 const 重用路径值 =15;
 const creep防御即将诞生敌人范围 = 4;
 const creep前往治疗的当前血量百分比 = 0.3;
 const creep前往攻击的当前血量百分比 = 0.8;
 const  防御塔补充限度 = 400;
 const 房间控制器升级启用能量限度=20*1000;
 const 能量罩修复限度 = 10*1000;
 const 自动修复启用限度 = 10*1000;

 const 防御塔自动修复启用能量百分比=0.3
 const 防御塔自动修复启用距离=40
 const 防御塔自动修复启用血量=10*1000
 const 防御塔自动修复护盾启用血量=50*1000

Creep.prototype.测试函数=function() {
    this.moveTo(25,25, {
    });
}

Creep.prototype.房间内移动=function(移动目标,颜色='#00ff00') {
    this.moveTo(移动目标.pos, {
        reusePath:重用路径值,//缓存前方多个 tick 将要移动的路径
        maxRooms: 1, // 寻路允许穿过的最大房间数
        visualizePathStyle: {stroke: 颜色} // 绘制移动路径
    });
}

Creep.prototype.前往所属房间=function (){
    if( this.room.name !== this.memory.所属房间) {
        this.moveTo(new RoomPosition(25,25,this.memory.所属房间), {visualizePathStyle: {stroke: COLOR_YELLOW}});
        return true;
    }
    return false;
}

Creep.prototype.闪避=function(闪避距离=4){
    var 攻击目标=this.pos.findClosestByRange(FIND_HOSTILE_CREEPS);
    if(攻击目标&&this.pos.inRangeTo(攻击目标, 闪避距离)){
        var 远离路径 = PathFinder.search(this.pos, {pos: 攻击目标.pos, range: 闪避距离+1}, {
            flee: true,
            plainCost: 1,
            swampCost: 5,
            roomCallback: function(roomName) {
                let room = Game.rooms[roomName];
                if (!room) return;
                let costs = new PathFinder.CostMatrix;
                room.find(FIND_STRUCTURES).forEach(function(struct) {
                    if (struct.structureType === STRUCTURE_ROAD) {
                        // 相对于平原，道路的通过成本更低
                        costs.set(struct.pos.x, struct.pos.y, 1);
                    } else if (struct.structureType !== STRUCTURE_CONTAINER &&
                               (struct.structureType !== STRUCTURE_RAMPART ||
                                !struct.my)) {
                        // 不能通过无法行走的建筑
                        costs.set(struct.pos.x, struct.pos.y, 0xff);
                    }
                });
                return costs;
            },
        });
        this.moveByPath(远离路径.path);
        return true;
    }
    return false;
}

Creep.prototype.工作状态判断=function(){

    if(this.memory.状态 != "获取"&&this.store.getUsedCapacity()== 0) {
        this.memory.状态 = "获取";
        this.say('🔄 获取');
    }
    
    if(this.memory.状态 != "工作"&&this.store.getFreeCapacity() == 0) {
        this.memory.状态 = "工作";
        this.say('🛠️ 工作');
    }
    
}

Creep.prototype.战斗状态判断=function(){

    if(this.memory.状态 != "战斗"&&this.hits>= this.hitsMax*creep前往攻击的当前血量百分比) {
        this.memory.状态 = "战斗";
        this.say('⚔️ 战斗');
    }

    if(this.memory.状态 != "治疗"&&this.hits<= this.hitsMax*creep前往治疗的当前血量百分比) {
        this.memory.状态 = "治疗";
        this.say('❤️ 治疗');
    }
    
}

Creep.prototype.从仓库拿取能量=function(从仓库拿取限度=0){
    var 仓库 = this.room.storage;
    if(仓库&&仓库.store[RESOURCE_ENERGY]>从仓库拿取限度){
        if(this.withdraw(仓库, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            this.房间内移动(仓库);
        }
        return true;
    }
    return false;
}

Creep.prototype.设定送回目标为塔=function(){

    var 塔数组 = this.room.find(FIND_MY_STRUCTURES, {
        filter: (structure) => {
            return structure.structureType == STRUCTURE_TOWER &&
                   structure.store.getFreeCapacity(RESOURCE_ENERGY) > 防御塔补充限度;
        }
    });

    塔数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
    
    if(塔数组.length > 0) {
        return 塔数组[0].id;
    }

}

Creep.prototype.设定送回目标为母巢扩展=function(){

    var 结构数组 = this.room.find(FIND_MY_STRUCTURES, {
        filter: (structure) => {
            return (structure.structureType == STRUCTURE_SPAWN ||
                    structure.structureType == STRUCTURE_EXTENSION) &&
                    structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0;
        }
    });
    
    // 按距离排序以找到最近的结构
    结构数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
    
    if(结构数组.length > 0) {
        return 结构数组[0].id;
    }

}

Creep.prototype.设定送回目标为实验室=function(){

    var 实验室数组 = this.room.find(FIND_MY_STRUCTURES, {
        filter: (structure) => {
            return (structure.structureType == STRUCTURE_LAB) &&
                    structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0;
        }
    });
    
    // 按距离排序以找到最近的结构
    实验室数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
    
    if(实验室数组.length > 0) {
        return 实验室数组[0].id;
    }

}

Creep.prototype.送回到目标=function(){

    var 目标 = Game.getObjectById(this.memory.目标);

    if(目标){

        if(目标.store.getFreeCapacity(RESOURCE_ENERGY)==0){
            delete this.memory.目标;
            return;
        }

        if(this.transfer(目标, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            this.房间内移动(目标);
        }

    }
    
}

Creep.prototype.分配能量源=function(){

    var 能量源数组 = this.room.find(FIND_SOURCES);
    
    for (var 能量源 of 能量源数组) {
        var 此房间总creep数组 = _.filter(Game.creeps, (c) => c.memory.所属角色 === this.memory.所属角色&&c.memory.所属房间==this.memory.所属房间);
        var 此能量源creep数组 = _.filter(Game.creeps, (c) => c.memory.能量源编号 === 能量源.id);
        // 如果没有同角色creep或少于一个，分配并中断循环
        if (此能量源creep数组.length < 此房间总creep数组.length/能量源数组.length) {
            this.memory.能量源编号 = 能量源.id;
            break;
        }
    }
}

Creep.prototype.寻敌=function(){        
    var 敌对creep数组=this.room.find(FIND_HOSTILE_CREEPS);
    if(敌对creep数组.length>0){
        敌对creep数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
        return 敌对creep数组[0];
    }
}

Creep.prototype.寻找最近建筑工地=function(){
    var 建筑工地数组 = this.room.find(FIND_CONSTRUCTION_SITES);
    if(建筑工地数组.length>0){
        建筑工地数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
        return 建筑工地数组[0];
    }
}

Creep.prototype.分配容器=function(){
    var 容器数组 = this.room.find(FIND_STRUCTURES, {filter: { structureType: STRUCTURE_CONTAINER }});
    if(容器数组){
        for (var 容器 of 容器数组) {
            var 总creep数组 = _.filter(Game.creeps, (c) => c.memory.所属角色 === this.memory.所属角色&&c.memory.所属房间==this.memory.所属房间);
            var 此容器creep数组 = _.filter(Game.creeps, (c) => c.memory.容器编号 === 容器.id);
            // 如果没有同角色creep或少于一个，分配并中断循环
            if (此容器creep数组.length < 总creep数组.length/容器数组.length) {
                this.memory.容器编号 = 容器.id;
                break;
            }
        }
    }
}

Creep.prototype.从指定容器拿取=function(){
    var 容器 = Game.getObjectById(this.memory.容器编号);
    if(容器){
        for(const 资源类型 in 容器.store) {
            if(this.withdraw(容器, 资源类型) == ERR_NOT_IN_RANGE&&容器.store[RESOURCE_ENERGY]!=0) {
                this.房间内移动(容器);
                break;
            }
        }
        return true;
    }
    return false;
}

Creep.prototype.从掉落资源拿取=function(){

    var 掉落资源 = this.pos.findClosestByRange(FIND_DROPPED_RESOURCES);
    if(掉落资源){
        if(this.pickup(掉落资源) == ERR_NOT_IN_RANGE) {
            this.房间内移动(掉落资源);
        }
        return true;
    }
    return false;

}

Creep.prototype.从墓碑拿取=function(){

    var 墓碑 = this.pos.findClosestByRange(FIND_TOMBSTONES);
    if(墓碑){
        // 遍历墓碑中的所有资源
        for(var 资源类型 in 墓碑.store) {
            if (this.withdraw(墓碑, 资源类型) == ERR_NOT_IN_RANGE) {
                this.房间内移动(墓碑);
            }
        }
        return true;
    }
    return false;

}

Creep.prototype.从掉落资源拿取能量=function(){

    var 掉落资源数组 = this.room.find(FIND_DROPPED_RESOURCES,{filter:掉落资源=>掉落资源.resourceType==RESOURCE_ENERGY});
    if(掉落资源数组.length>0){
        掉落资源数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
        if(this.pickup(掉落资源数组[0]) == ERR_NOT_IN_RANGE) {
            this.房间内移动(掉落资源数组[0]);
        }
        return true;
    }
    return false;

}

Creep.prototype.建造=function(){
    
    var 建筑工地 = this.pos.findClosestByRange(FIND_CONSTRUCTION_SITES);

    var 建筑工地=this.寻找最近建筑工地();
    if(建筑工地){
        this.say(建筑工地)
        if(this.build(建筑工地) == ERR_NOT_IN_RANGE) {
            this.房间内移动(建筑工地)
            return true;
        }
    }
    return false;

}

Creep.prototype.设定修复目标为能量罩=function(){

    var 需修复能量罩 = this.pos.findClosestByRange(FIND_STRUCTURES, {
        filter: (结构) => 结构.structureType == STRUCTURE_RAMPART&&
        结构.hits<=能量罩修复限度
    });
    if(需修复能量罩){
        this.memory.目标修复建筑=需修复能量罩.id;
        this.memory.目标修复血量=能量罩修复限度;
    }
}

Creep.prototype.设定修复目标为低血量建筑=function(){

    var 需修复普通建筑 = this.pos.findClosestByRange(FIND_STRUCTURES, {
        filter: (结构) => 结构.hits < 结构.hitsMax && 
        结构.structureType!=STRUCTURE_RAMPART&&
        结构.hits<=自动修复启用限度
    });
    if(需修复普通建筑){
        this.memory.目标修复建筑=需修复普通建筑.id;
        this.memory.目标修复血量=自动修复启用限度;
    }

}

Creep.prototype.修复=function(){

    if (!this.memory.目标修复建筑) {this.设定修复目标为能量罩();}
    if (!this.memory.目标修复建筑) {this.设定修复目标为低血量建筑();}
    

    if(this.memory.目标修复建筑){
        var 需修复建筑=Game.getObjectById(this.memory.目标修复建筑);
        if(this.repair(需修复建筑) == ERR_NOT_IN_RANGE) {
            this.房间内移动(需修复建筑);
        }

        if(需修复建筑.hits>=this.memory.目标修复血量){
            delete this.memory.目标修复建筑;
            delete this.memory.目标修复血量;
        }
        return true;
    }
    return false;
}

Creep.prototype.采集=function(){

    var 能量源 = Game.getObjectById(this.memory.能量源编号);
    
    // 如果没有找到容器，直接移动到能量源采集
    if (this.harvest(能量源) == ERR_NOT_IN_RANGE) {
        this.房间内移动(能量源);
    }
    
}

Creep.prototype.采集到采集link=function(){
    
    // 找到能量源
    var 能量源 = Game.getObjectById(this.memory.能量源编号);

    // 找到能量源旁边的采集link
    var 采集link数组 = 能量源.pos.findInRange(FIND_STRUCTURES, 2, {filter: (s) => s.structureType == STRUCTURE_LINK});

    if (采集link数组.length){

        this.memory.目标=采集link数组[0].id;

        this.工作状态判断();

        if(this.memory.状态=="获取") {this.采集();return;}

        if(this.memory.状态=="工作") {this.送回到目标();return;}

        return true;
    }

    return false;

}

Creep.prototype.容器上采集=function(){

    var 能量源 = Game.getObjectById(this.memory.能量源编号);

    if (能量源) {

        var 容器数组 = 能量源.pos.findInRange(FIND_STRUCTURES, 1, {filter: (s) => s.structureType == STRUCTURE_CONTAINER});
    
        if (容器数组.length>0) {
            // 移动到容器并尝试采集能量源
            if (this.pos.isEqualTo(容器数组[0].pos)) {
                this.harvest(能量源);
            } 
            else {
                this.房间内移动(容器数组[0]);
            }
            
        }
    }

}

Creep.prototype.采集矿藏=function(){
    var 矿井 = this.room.find(FIND_MINERALS)[0];
    if(矿井){
        if(this.harvest(矿井)== ERR_NOT_IN_RANGE) {
            this.房间内移动(矿井);
        }
        return true;
    }
    return false;
}

Creep.prototype.送回到仓库=function(){

    var 仓库=this.room.storage;

    if (仓库) {
        
        for(const 资源类型 in this.store) {
            if(this.transfer(仓库, 资源类型) == ERR_NOT_IN_RANGE) {
                this.moveTo(仓库, {
                    visualizePathStyle: {stroke: '#ffffff'}
                });
            }
        }

        return true;
        
    }

    return false;

}

Creep.prototype.送回到指定房间仓库=function(){

    var 所属房间名=this.memory.所属房间;
    var 所属房间=Game.rooms[所属房间名];

    if(所属房间.memory.房间模式=="额外开采"){

        var 目标房间名=所属房间.memory.送回房间;
        var 目标房间=Game.rooms[目标房间名];
        var 仓库=目标房间.storage;

        for(const 资源类型 in this.store) {
            if(this.transfer(仓库, 资源类型) == ERR_NOT_IN_RANGE) {
                this.moveTo(仓库, {
                    visualizePathStyle: {stroke: '#ffffff'}
                });
            }
        }
        return true;
    }
    return false;

}

Creep.prototype.前往治疗=function(){        
    if (this.hits<this.hitsMax*creep前往治疗的当前血量百分比) {
        var 治疗旗帜 = Game.flags['治疗'];
        if(治疗旗帜){  
            this.moveTo(治疗旗帜, {visualizePathStyle: {stroke: '#0000ff'}})
            return true; // 返回true表示creep需要治疗
        }
    }
    return false; // 返回false表示creep不需要治疗
}

Creep.prototype.前往攻击旗帜房间=function(){

    var 攻击旗帜 = Game.flags['攻击'];
    
    if(!攻击旗帜){return true;}

    // 如果有旗帜且creep不在旗帜的房间
    if(攻击旗帜 && (!攻击旗帜.room || this.room.name !== 攻击旗帜.room.name)) {
        // 向旗帜移动，路径设为红色
        this.moveTo(攻击旗帜, {
            reusePath: 10,        // 重用路径 10 个 ticks
            serializeMemory: true, // 将路径序列化存储在内存中
            noPathFinding: false,   // 如果没有路径，则进行路径查找
            visualizePathStyle: {stroke: '#ff0000'}
        });
        return true; // 早期返回，防止执行下面的攻击逻辑

    }
    
    return false;
}

Creep.prototype.设定攻击目标为攻击旗帜位置建筑=function(){
    var 敌人建筑数组 = this.room.find(FIND_STRUCTURES,{
        filter:(敌人建筑)=>敌人建筑.pos.isEqualTo(Game.flags['攻击'].pos)
    });
    if(敌人建筑数组.length > 0) {
        return 敌人建筑数组[0];
    }
}

Creep.prototype.设定攻击目标为敌人拓展=function(){
    var 敌人拓展 = this.pos.findClosestByRange(FIND_HOSTILE_STRUCTURES, {
        filter: (structure) => structure.structureType == STRUCTURE_EXTENSION
    });
    if(敌人拓展) {
        return 敌人拓展;
    } 
}

Creep.prototype.设定攻击目标为敌人塔=function(){
    var 敌人塔 = this.pos.findClosestByRange(FIND_HOSTILE_STRUCTURES, {
        filter: (structure) => structure.structureType == STRUCTURE_TOWER
    });
    if(敌人塔) {
        return 敌人塔;
    } 
}

Creep.prototype.设定攻击目标为敌人creep=function(){
    var 敌人screep = this.pos.findClosestByRange(FIND_HOSTILE_CREEPS, {
        filter: function(敌人Creep) {
            // 确认该敌人Creep的用户名不在盟友列表中
            return !盟友数组.includes(敌人Creep.owner.username);
        }
    });    
    if(敌人screep) {
        return 敌人screep;
    } 
}

Creep.prototype.设定攻击目标为敌人建筑=function(){
    var 敌人建筑数组 = this.pos.findClosestByRange(FIND_HOSTILE_STRUCTURES,{filter:function(建筑){return 建筑.structureType != STRUCTURE_CONTROLLER}});
    if(敌人建筑数组.length > 0) {
        return this.pos.findClosestByRange(敌人建筑数组);
    }
}

Creep.prototype.攻击=function(攻击目标){
    if(!this.pos.inRangeTo(攻击目标,1)){
        this.moveTo(攻击目标);
        this.治愈();
    }
    else{
        this.attack(攻击目标)
    }

}

Creep.prototype.治愈=function(){
    var 需修复集合者数组=this.room.find(FIND_CREEPS,{
        filter:(creep)=>
        creep.hits<creep.hitsMax&&(
            盟友数组.includes(creep.owner.username)||
            creep.my
        )
    })
    需修复集合者数组.sort((a, b) => this.pos.getRangeTo(a) - this.pos.getRangeTo(b));
    if(需修复集合者数组.length>0) {
        if(this.pos.isNearTo(需修复集合者数组[0])) {
            this.heal(需修复集合者数组[0]);
        }
        else {
            this.rangedHeal(需修复集合者数组[0]);
        }
    }
    else{
        this.heal(this);
    }

}

Creep.prototype.防御即将诞生敌人=function(){

    var 守护者巢穴数组 = this.room.find(FIND_STRUCTURES, {filter: { structureType: STRUCTURE_KEEPER_LAIR }});

    if(守护者巢穴数组.length>0){

        // 按照即将刷新的时间对守护者巢穴进行排序
        守护者巢穴数组.sort((守护者巢穴a, 守护者巢穴b) => 守护者巢穴a.ticksToSpawn - 守护者巢穴b.ticksToSpawn );

        this.say("待敌："+守护者巢穴数组[0].pos.x+" "+守护者巢穴数组[0].pos.y);

        // 如果creep不在第一个守护者巢穴的一定范围内
        if (!this.pos.inRangeTo(守护者巢穴数组[0], creep防御即将诞生敌人范围)) {
            this.房间内移动(守护者巢穴数组[0]);
        }

        return true;

    }

    return false;
}

Creep.prototype.从最近能量节点拿取=function(){


    var 最近能量节点 = this.pos.findClosestByPath(FIND_STRUCTURES, {
        filter: (结构) => ( 结构.structureType == STRUCTURE_LINK || 结构.structureType == STRUCTURE_STORAGE ) && 结构.store[RESOURCE_ENERGY]>0
    });

    var 仓库 = this.room.storage;    
    if (仓库!=undefined&&this.pos.x==仓库.pos.x+1&&this.pos.y==仓库.pos.y) {
        this.moveTo(仓库.pos.x-1,仓库.pos.y)
    }

    if(最近能量节点){

        if(this.withdraw(最近能量节点, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            this.房间内移动(最近能量节点);
        }

        return true;

    }

    return false;

}

Creep.prototype.升级=function(){

    var 房间控制器 = this.room.controller;

    if(房间控制器){

        if(this.upgradeController(房间控制器) == ERR_NOT_IN_RANGE) {
            this.房间内移动(房间控制器);
        }

        return true;

    }

    return false;

}

Creep.prototype.预订=function(){
    var 房间控制器 = this.room.controller;        
    if(!房间控制器.my) {
        switch (this.reserveController(房间控制器)){
            case ERR_NOT_IN_RANGE:this.moveTo(房间控制器);break;
            case ERR_INVALID_TARGET:this.attackController(房间控制器);break;
        }
        return true;
    }
    return false;
}

Creep.prototype.占领=function(){
    var 占领旗帜 = Game.flags['占领'];
    if(占领旗帜&&占领旗帜.room){
        var 房间控制器 = 占领旗帜.room.controller;        
        if(房间控制器&&!房间控制器.my) {
            switch (this.claimController(房间控制器)){
                case ERR_NOT_IN_RANGE:this.moveTo(房间控制器);break;
                case ERR_INVALID_TARGET:this.attackController(房间控制器);break;
            }
            return true;
        }
    }
    return false;
}

Creep.prototype.前往旗帜=function(旗帜名称){
    var 旗帜 = Game.flags[旗帜名称];
    // 如果有旗帜且creep不在旗帜的房间
    if(旗帜) {
        // 向旗帜移动，路径设为白色
        this.moveTo(旗帜, {visualizePathStyle: {stroke: '#FFFFFF'}});
        return true;
    }
    
    return false;
}

//  尚未启用
// //StructureTower行为扩展
// StructureTower.prototype.自动攻击=function() {
//     var 敌人screep数组 = this.room.find(FIND_HOSTILE_CREEPS, {
//         filter: function(敌人Creep) {
//             // 确认该敌人Creep的用户名不在盟友列表中
//             return !盟友数组.includes(敌人Creep.owner.username);
//         }
//     });   
    
//     if (敌人screep数组.length>0) {
//         var 最多修复部件敌人 = null;
//         var 最高修复部件数量 = 0;

//         for (var i = 0; i < 敌人screep数组.length; i++) {
//             var 当前敌人 = 敌人screep数组[i];
//             var 修复部件数量 = 当前敌人.getActiveBodyparts(HEAL);

//             if (修复部件数量 >= 最高修复部件数量) {
//                 最高修复部件数量 = 修复部件数量;
//                 最多修复部件敌人 = 当前敌人;
//             }
//         }

//         if (最多修复部件敌人) {
//             this.attack(最多修复部件敌人);
//         }
//     }
// }

// StructureTower.prototype.自动修复=function() {
//     if (塔.store[RESOURCE_ENERGY] > 塔.store.getCapacity(RESOURCE_ENERGY) * 防御塔自动修复启用能量百分比) {

//         if (!需修复建筑) {
//             var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
//                 filter: (结构) => 结构.structureType == STRUCTURE_RAMPART&&
//                 结构.hits<=防御塔自动修复护盾启用血量
//             });
//         }
//         if (!需修复建筑) {
//             var 需修复建筑 = 塔.pos.findClosestByRange(FIND_STRUCTURES, {
//                 filter: (结构) => 结构.hits < 结构.hitsMax && 
//                 塔.pos.getRangeTo(结构) <= 防御塔自动修复启用距离 &&
//                 结构.hits<=防御塔自动修复启用血量
//             });
//         }

//         if (需修复建筑) {
//             塔.repair(需修复建筑);
//         }
//     }
// }

