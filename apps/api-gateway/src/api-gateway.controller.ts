import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateProductDto } from '@app/shared';
import { ApiGatewayService } from './api-gateway.service';

@Controller('products')
export class ApiGatewayController {
  constructor(private readonly apiGatewayService: ApiGatewayService) {}

  @Post('tcp')
  createTcp(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaTcp(dto);
  }

  @Get('tcp')
  getTcp() {
    return this.apiGatewayService.getViaTcp();
  }

  @Post('redis')
  createRedis(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaRedis(dto);
  }

  @Get('redis')
  getRedis() {
    return this.apiGatewayService.getViaRedis();
  }

  @Post('rmq')
  createRmq(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaRmq(dto);
  }

  @Get('rmq')
  getRmq() {
    return this.apiGatewayService.getViaRmq();
  }

  @Post('nats')
  createNats(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaNats(dto);
  }

  @Get('nats')
  getNats() {
    return this.apiGatewayService.getViaNats();
  }

  @Post('mqtt')
  createMqtt(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaMqtt(dto);
  }

  @Get('mqtt')
  getMqtt() {
    return this.apiGatewayService.getViaMqtt();
  }

  @Post('kafka')
  createKafka(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaKafka(dto);
  }

  @Get('kafka')
  getKafka() {
    return this.apiGatewayService.getViaKafka();
  }

  @Post('grpc')
  createGrpc(@Body() dto: CreateProductDto) {
    return this.apiGatewayService.createViaGrpc(dto);
  }

  @Get('grpc')
  getGrpc() {
    return this.apiGatewayService.getViaGrpc();
  }
}
