import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('listing')
export class PhoneCall {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('varchar', { length: 255 })
  phone_number: string;

  @Column('int')
  cellid: number;

  @Column('int')
  lac: number;

  @Column('timestamp')
  datetime: Date;

  @Column('timestamp', { default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column('timestamp', { default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}
