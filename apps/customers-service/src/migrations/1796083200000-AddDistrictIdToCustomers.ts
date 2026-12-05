import { MigrationInterface, QueryRunner } from 'typeorm';
import { DatabaseSchema } from '@takumi/database';

export class AddDistrictIdToCustomers1796083200000 implements MigrationInterface {
  name = 'AddDistrictIdToCustomers1796083200000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "${DatabaseSchema.CUSTOMERS}"."customers" ADD COLUMN IF NOT EXISTS district_id text`,
    );
  }

  async down(): Promise<void> {
    throw new Error('This migration cannot be reverted without risking existing district data');
  }
}
