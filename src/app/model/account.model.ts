export interface accountDetails {
  accountId: string;
  balance: string;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  accountOperationDTOS: accountOperation[];
}
export interface accountOperation {
  id: number;
  operationDate: Date;
  amount: number;
  type: string;
  description: string;
}
