import Phaser from 'phaser'

class MainScene extends Phaser.Scene {
  constructor(){ super('main') }
  preload(){ }
  create(){
    this.add.text(100,100,'Phaser Template', { font: '24px Arial', color: '#fff' })
  }
  update(){}
}

const config = { type: Phaser.AUTO, width:800, height:600, scene: MainScene }
new Phaser.Game(config)
