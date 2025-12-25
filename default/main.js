var roleHarvester = require('role.harvester');
var roleUpgrader = require('role.upgrader');
var roleBuilder = require('role.builder');

module.exports.loop = function () {
    // 清理无效的Creep内存
    for (var name in Memory.creeps) {
        if (!Game.creeps[name]) {
            delete Memory.creeps[name];
            console.log('清理无效内存:', name);
        }
    }

    // 自动生成不同角色Creep
    const spawn = Game.spawns['Spawn1'];
    const harvesters = _.filter(Game.creeps, (creep) => creep.memory.role === 'harvester');
    if (harvesters.length < 2) {
        spawn.spawnCreep([WORK, CARRY, MOVE], `Harvester_${Game.time}`, { memory: { role: 'harvester' } });
    }

    const upgraders = _.filter(Game.creeps, (creep) => creep.memory.role === 'upgrader');
    if (upgraders.length < 2) {
        spawn.spawnCreep([WORK, CARRY, MOVE], `Upgrader_${Game.time}`, { memory: { role: 'upgrader' } });
    }

    const builders = _.filter(Game.creeps, (creep) => creep.memory.role === 'builder');
    if (builders.length < 1) {
        spawn.spawnCreep([WORK, CARRY, MOVE], `Builder_${Game.time}`, { memory: { role: 'builder' } });
    }

    // 防御塔逻辑
    const tower = Game.getObjectById('TOWER_ID'); // 替换为实际防御塔ID
    if (tower) {
        const damagedStructure = tower.pos.findClosestByRange(FIND_STRUCTURES, {
            filter: (s) => s.hits < s.hitsMax
        });
        if (damagedStructure) tower.repair(damagedStructure);

        const hostile = tower.pos.findClosestByRange(FIND_HOSTILE_CREEPS);
        if (hostile) tower.attack(hostile);
    }

    // 分配角色行为
    for (const name in Game.creeps) {
        const creep = Game.creeps[name];
        switch (creep.memory.role) {
            case 'harvester':
                roleHarvester.run(creep);
                break;
            case 'upgrader':
                roleUpgrader.run(creep);
                break;
            case 'builder':
                roleBuilder.run(creep);
                break;
        }
    }
};