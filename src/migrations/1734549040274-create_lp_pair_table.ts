import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateLpPairTable1734549040274 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "lp_pair",
        columns: [
          {
            name: "id",
            type: "int",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment",
          },
          {
            name: "token0",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "token1",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "fee",
            type: "int",
            isNullable: false,
          },
          {
            name: "address",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "active",
            type: "boolean",
            default: false,
          },
          {
            name: "tickerUpper",
            type: "float",
          },
          {
            name: "tickerLower",
            type: "float",
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "now()",
          },
          {
            name: "deletedAt",
            type: "timestamp",
            isNullable: true,
          },
        ],
      }),
      true,
      true,
      true,
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("lp_pair");
  }
}
