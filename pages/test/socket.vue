<template>
  <view class="app">
    <text class="tip">跳绳MAC ID: {{uuid}}</text>
    <view class="box" v-for="(item, index) in devices">
      <view class="device">设备：{{item.deviceId}}</view>
      <view class="status" :class="item.connect? 'green': 'red'">{{item.connect? '已连接': '未连接'}}</view>
      <view class="row">
        <view class="btn" @click="connectSuccess(index)" v-if="!item.connect">连接</view>
        <view class="btn" @click="disconnect(index)" v-if="item.connect">断开连接</view>
      </view>
    </view>
    <mix-loading v-if="isLoading"/>
  </view>
</template>

<script>
import io from 'js_sdk/huzhen555-uniappsocketio/uniapp.socket.io';

export default {
  data() {
    return {
      uuid: '41:42:B3:FF:A5:F7',
      socket: [], // Socket.IO连接实例
      devices: [
        {deviceId: 'xxxx', connect: false},
        {deviceId: 'yyyy', connect: false},
      ]
    }
  },
  async mounted() {
    this.devices.forEach((item, index) => {
      this.connectToSocket(index);
    })
    //查询当前绳子被谁连接
    let deviceNo = await this.$get('/rope-connect/otherConnected', {uuid: this.uuid});
    if (deviceNo.data) {
      //有人连接着
      this.devices.map((obj) => {
        if (obj.deviceId === deviceNo.data) {
          obj.connect = true;
        }
      })
    } else {
      //无人连接着
    }
  },
  beforeDestroy() {
    this.devices.forEach((item, index) => {
      this.disconnectFromSocket(index);
    })
  },
  methods: {
    async connectSuccess(index) {
      let flag = false;
      this.devices.forEach(device => {
        if (device.connect) flag = true;
      })
      if (flag) {
        uni.showModal({
          title: "提示", content: "您的绳子已被他人连接，是否确定断开他人连接",
          success: async (res) => {
            if (res.confirm) {
              await this.$post('/rope-connect/unlockConnect', {uuid: this.uuid});
              this.$util.msg("断开他人连接成功")
              setTimeout(async () => {
                await this.connect(index)
              }, 3000)
            }
          }
        })
      } else {
        await this.connect(index);
      }
    },
    async connect(index) {
      let obj = this.devices[index];
      await this.$post('/rope-connect/connectSuccess', {deviceNo: obj.deviceId, uuid: this.uuid});
      this.devices[index].connect = true;
      this.$util.msg("连接成功");
    },
    async disconnect(index) {
      await this.$post('/rope-connect/disconnect', {uuid: this.uuid});
      this.devices[index].connect = false;
      this.$util.msg("断开成功");
    },
    connectToSocket(index) {
      // 创建Socket.IO连接实例
      let socket = this.socket[index];
      socket = io('ws://192.168.0.177:9555/rope?d=' + this.devices[index].deviceId);

      // 监听连接成功事件
      socket.on('connect', () => {
        console.log('device ', this.devices[index].deviceId, ' connect success');
      });

      // 监听断开连接事件
      socket.on('disconnect', () => {
        console.log('device ', this.devices[index].deviceId, ' disconnect');
      });
      socket.on('unlock-rope', (data) => {
        console.log('device ', this.devices[index].deviceId, ' receive data: ', data);
        if (data === this.uuid) {
          this.devices[index].connect = false;
        }
      });
    },
    disconnectFromSocket(index) {
      // 断开Socket.IO连接
      let socket = this.socket[index];
      if (socket) {
        socket.disconnect();
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.app{
  background: #fff;
  height: 100%;
  font-size: 28rpx;
  padding: 30rpx;
  .tip{
    color:#333;
    height: 100rpx;
    line-height: 100rpx;
  }
  .box{
    border-radius: 20rpx;
    background: #f1f1f1;
    margin-bottom: 20rpx;
    padding: 20rpx 30rpx;
    view{
      margin-bottom: 30rpx;
      &.green{
        color: green;
      }
      &.red{
        color: red;
      }
    }
    .btn{
      height: 50rpx;
      line-height: 50rpx;
      background: #0E86EB;
      color:#fff;
      border-radius: 10rpx;
      width: 130rpx;
      text-align: center;
      margin-right: 20rpx;
      font-size: 24rpx;
      margin-bottom: 0rpx;
    }
    .row{
      margin-bottom: 0rpx;
    }
  }
}
</style>