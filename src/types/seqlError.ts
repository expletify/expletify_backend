export interface SqlError {
  code?: string;
  mappingStatusCode: number;
  origionalMessage?: string;
  sqlMessage: string;
}

export interface ThrownSqlError {
  parent?: SqlError;
}
