import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateTokenTable1734548782161 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "token",
        columns: [
          {
            name: "id",
            type: "int",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment",
          },
          {
            name: "name",
            type: "varchar",
          },
          {
            name: "chain_id",
            type: "int",
            isNullable: false,
          },
          {
            name: "authorized",
            type: "boolean",
            default: false,
          },
          {
            name: "symbol",
            type: "varchar",
          },
          {
            name: "address",
            type: "varchar",
          },
          {
            name: "decimals",
            type: "int",
            isNullable: true,
          },
        ],
      }),
      true,
      true,
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("token");
  }
}
