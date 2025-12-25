//打0.0.5就没有更新过...
var 交易引擎模块 = {
    /** @param {Room} 房间 **/
    run: function(房间) {
        
    }
};


module.exports = 交易引擎模块;


function 完成购买订单(房间, 资源类型, 期望卖出单价) {
    
    var 购买订单 = Game.market.getAllOrders(订单 => 订单.type === ORDER_BUY && 订单.resourceType === 资源类型);

    var energy平均价格 = Memory.市场.平均价格[RESOURCE_ENERGY];

    var 最佳订单 = null;
    var 最大获利 = -Infinity;

    购买订单.forEach(订单 => {
        var 能量成本 = Game.market.calcTransactionCost(订单.amount, 房间.name, 订单.roomName);
        var 总获利 = 订单.price * 订单.amount - 能量成本 * energy平均价格;

        if (总获利 > 最大获利 && 总获利 >= 期望卖出单价) {
            最佳订单 = 订单;
            最大获利 = 总获利;
        }

    });
    
    if (最佳订单) {Game.market.deal(最佳订单.id, 最佳订单.amount, 房间.name);}

}

function 完成出售订单(房间, 资源类型, 期望买入单价){

    var 购买订单 = Game.market.getAllOrders(订单 => 订单.type === ORDER_SELL && 订单.resourceType === 资源类型);

    var energy平均价格 = Memory.市场.平均价格[RESOURCE_ENERGY];

    var 最佳订单 = null;
    var 最大开销 = Infinity; // 更改为 Infinity，因为我们要寻找小于这个值的开销

    购买订单.forEach(订单 => {
        var 能量成本 = Game.market.calcTransactionCost(订单.amount, 房间.name, 订单.roomName);
        var 总开销 = 订单.price * 订单.amount + 能量成本 * energy平均价格;

        // 更新条件以寻找成本小于等于期望买入单价的订单
        if (总开销 < 最大开销 && 订单.price <= 期望买入单价) { 
            最佳订单 = 订单;
            最大开销 = 总开销;
        }
    });

    // 执行交易前确认最佳订单存在
    if (最佳订单 && Game.market.credits >= 最大开销) {
        Game.market.deal(最佳订单.id, 最佳订单.amount, 房间.name);
    }
}

function 创建购买订单(){

}

function 创建出售订单(){

}


function 获取资源平均价格(资源类型) {
    
    if(Memory.市场.平均价格.资源类型&&Game.time%2000!=0){return;}

    // 获取市场上关于特定资源的所有订单
    let 订单列表 = Game.market.getAllOrders({ resourceType: 资源类型 });

    // 定义变量来存储总价和总量
    let 总价 = 0;
    let 总量 = 0;

    // 遍历所有订单，计算总价和总量
    for (let 订单 of 订单列表) {
        总价 += 订单.price * 订单.remainingAmount;
        总量 += 订单.remainingAmount;
    }

    // 计算平均价格
    let 均价 =总价 / 总量;

    Memory.市场.平均价格[资源类型]=均价;

}

