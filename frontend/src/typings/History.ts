import ModelBase from 'App/ModelBase';

export type HistoryEventType =
  | 'releaseGrabbed'
  | 'indexerQuery'
  | 'indexerRss'
  | 'indexerAuth';

export type HistoryQueryType =
  | 'search'
  | 'tvsearch'
  | 'movie'
  | 'book'
  | 'music';

export interface ReleaseGrabbedHistoryData {
  source: string;
  host: string;
  limit: number;
  offset: number;
  elapsedTime: number;
  grabTitle: string;
  infoUrl: string;
  url: string;
  publishedDate: string;
  downloadClient: string;
  downloadClientName: string;
  grabMethod: string;
}

export interface IndexerQueryHistoryData {
  source: string;
  host: string;
  limit: number;
  offset: number;
  elapsedTime: number;
  query: string;
  queryResults: number;
  categories: string;
  url: string;
  queryType: HistoryQueryType;
  cached: string;
}

export interface IndexerAuthHistoryData {
  elapsedTime: string;
}

export type HistoryData =
  | ReleaseGrabbedHistoryData
  | IndexerQueryHistoryData
  | IndexerAuthHistoryData;

interface History extends ModelBase {
  indexerId: number;
  date: string;
  successful: boolean;
  eventType: HistoryEventType;
  data: HistoryData;
}

export default History;
