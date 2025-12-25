
const 拿取限度=2*1000

var link模块 = {

    /** @param {Room} 房间 **/
        run: function(房间) {

            if(房间.memory.link&&房间.memory.link.总控link&&房间.memory.link.升级link){

                var 总控link = Game.getObjectById(房间.memory.link.总控link);
                var 升级link = Game.getObjectById(房间.memory.link.升级link);
                var link数组 = 房间.find(FIND_MY_STRUCTURES, {filter: (structure) => structure.structureType == STRUCTURE_LINK});

                // 检查发送者Link和接收者Link是否存在且不是同一个
                if (总控link && 升级link && 总控link.id !== 升级link.id) {

                    var 仓库 = 房间.storage;

                    if(仓库.store[RESOURCE_ENERGY]>=拿取限度){

                        // 检查发送者Link中的能量是否足够发送
                        // 并且接收者Link的能量不满
                        if (总控link.store[RESOURCE_ENERGY] > 0 && 
                            升级link.store.getFreeCapacity(RESOURCE_ENERGY) > 0) {
                        
                            // 发送能量
                            总控link.transferEnergy(升级link);
                        }
                    }
                }
                for(var link名 in link数组){
                    var link = link数组[link名];
                    if(link!=总控link&&link!=升级link){
                        link.transferEnergy(总控link);
                    }
                }
                
            }
            
        }
    };
    
    
    module.exports = link模块;