import { Account, TransactionID } from '@/routes/oanda/models';

export type AccountsListResponse = {
  id: string;
  tags: string[];
  mt4AccountID?: string;
}[];

export type AccountDetailsResponse = {
  account: Account;
  // The ID of the most recent Transaction created for the Account.
  lastTransactionID: TransactionID;
};
