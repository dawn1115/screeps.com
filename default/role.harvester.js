module.exports = {
    run: function(creep) {
        // 能量采集阶段
        if (creep.store.getFreeCapacity() > 0) {
            const source = creep.pos.findClosestByPath(FIND_SOURCES_ACTIVE);
            if (!source) return; // 增加空值保护
            if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
                creep.moveTo(source);
            }
        } 
        // 能量投放阶段
        else {
            // 优先填充Spawn
            const spawn = Game.spawns['Spawn1'];
            if (spawn && spawn.store.getFreeCapacity(RESOURCE_ENERGY) > 0) {
                if (creep.transfer(spawn, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(spawn);
                }
            }
            // 次选升级控制器
            else {
                const target = creep.room.controller;
                if (creep.transfer(target, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(target);
                }
            }
        }
    }
}