import React from 'react';
import Button from 'Components/Link/Button';
import Modal from 'Components/Modal/Modal';
import ModalBody from 'Components/Modal/ModalBody';
import ModalContent from 'Components/Modal/ModalContent';
import ModalFooter from 'Components/Modal/ModalFooter';
import ModalHeader from 'Components/Modal/ModalHeader';
import Indexer from 'Indexer/Indexer';
import { HistoryData, HistoryEventType } from 'typings/History';
import translate from 'Utilities/String/translate';
import HistoryDetails from './HistoryDetails';

function getHeaderTitle(eventType: HistoryEventType) {
  switch (eventType) {
    case 'indexerQuery':
      return 'Indexer Query';
    case 'releaseGrabbed':
      return 'Release Grabbed';
    case 'indexerAuth':
      return 'Indexer Auth Attempt';
    case 'indexerRss':
      return 'Indexer Rss Query';
    default:
      return 'Unknown';
  }
}

interface HistoryDetailsModalProps {
  isOpen: boolean;
  eventType: HistoryEventType;
  indexer: Indexer;
  date: string;
  data: HistoryData;
  onModalClose: () => void;
}

function HistoryDetailsModal(props: HistoryDetailsModalProps) {
  const { isOpen, eventType, indexer, date, data, onModalClose } = props;

  return (
    <Modal isOpen={isOpen} onModalClose={onModalClose}>
      <ModalContent onModalClose={onModalClose}>
        <ModalHeader>{getHeaderTitle(eventType)}</ModalHeader>

        <ModalBody>
          <HistoryDetails
            eventType={eventType}
            indexer={indexer}
            date={date}
            data={data}
          />
        </ModalBody>

        <ModalFooter>
          <Button onPress={onModalClose}>{translate('Close')}</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

export default HistoryDetailsModal;
