export default{
	methods: {
		//详情页刷新列表
		refreshPreList(){
			this.$util.prePage() && this.$util.prePage().refreshList && this.$util.prePage().refreshList();
		},
		//确认对话框点击确定触发
		onModalConfirm(){
			//根据弹出对话框时定义的modalConfirmFn决定执行事件
			this.$util.throttle(async ()=>{
				this[this.modalConfirmFn]();
			})
		},
		//支付订单
		pay(data){
			var arr = [data.id];
			let sourcePage = this.curPage === 'orderList' ? 'orderList': 'orderDetail';
			this.navTo('/pages/wallet/pay?sourcePage='+sourcePage+'&ids=' + JSON.stringify(arr))
		},
		//取消订单弹窗确认
		cancelOrder(data){
			this.modalText = '您是否确定要取消订单';
			this.modalConfirmFn = 'cancelOrderConfirm';
			this.curData = data;
			this.$refs.mixModal.open();
		},
		//取消订单提交
		async cancelOrderConfirm(){
			const res = await this.$post('/order/cancel', {id: this.curData.id})
			if(this.curPage === 'orderList'){
				this.refreshList();
			}else{
				this.loadData();
				this.refreshPreList
			}
		},
		//查看物流
		navToExpress(data){
			if(data.slaves.length == 1){
				this.navTo(`/pages/order/express?no=${data.slaves[0].shipNo}`);
			}else{
				this.navTo(`/pages/order/express-list?id=${data.id}`);
			}
		},
		//确认收货 弹窗确认
		confirmReceipt(data){
			let slaves = data.slaves;
			this.modalText = '请确保您已收到商品，并检查无损后再确认收货';
			slaves.forEach(item =>{
				if(item.refundStatus == 1 || item.refundStatus == 2){
					this.modalText = '该订单存在退款中的商品，确认收货将关闭退款';
				}
			})
			
			this.modalConfirmFn = 'confirmReceiptConfirm';
			this.curData = data;
			this.$refs.mixModal.open();
		},
		//确认收货提交
		async confirmReceiptConfirm(){
			const res = await this.$post('/order/confirm', {
				id: this.curData.id
			})
			if(this.curPage === 'orderList'){
				this.refreshList();
			}else{
				this.loadData();
				this.refreshPreList
			}
		},
		//去评价
		rate(data){
			this.navTo('/pages/rating/add?id=' + data.id);
		}
	}
}









