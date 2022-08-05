import React, { Component, useState } from 'react'

// import { RNCamera } from 'react-native-camera'

import {
  AppRegistry,
  StyleSheet,
  Text,
  TouchableOpacity,
  Linking,
  Alert,
  View,
  Modal,
  Image,
  Button, ScrollView
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import QRCodeScanner from 'react-native-qrcode-scanner';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component';
import { DataTable, Avatar } from 'react-native-paper';
import { RNCamera } from 'react-native-camera';
import { Getallqrcodedata } from '../Api/api';

import { ContentURL } from "../../config";
export class CameraScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      isVisible: false,
    qrcodeinfo: []
    };
  }
  onSuccess = ({ data }) => {
    if (data != null && data !== undefined && data !== "") {
      console.log("Qrcode:= ", data)
      this.getallqrcode(data)
     }

  };


  getallqrcode(url) {
    Getallqrcodedata(url)
      .then((res) => {
        console.log("res:= ", res.data)
        this.setState({ isVisible: true })
        this.setState({ qrcodeinfo: res.data })
      })
      .catch((err) => {
        this.setState({ qrcodeinfo: [] })
        console.log(err)
      })
  }

  render() {
    const state = this.state;
    return (
      <View style={styles.container}>
        <>
          <QRCodeScanner
            onRead={this.onSuccess}
            ref={(node) => { this.scanner = node }}
            cameraStyle={{ height: '100%', marginTop: 60 }}
            // flashMode={RNCamera.Constants.FlashMode.torch}
            topContent={
              <View style={styles.HeaderContainer}>
                <Text style={styles.textBold}>Meal Ordering System </Text>
                <MaterialIcons name='qr-code-scanner' size={35} color='black' />
              </View>
            }
            showMarker
          />
          <Modal
            animationType={"fade"}
            transparent={true}
            visible={this.state.isVisible}
            onRequestClose={() => { console.log("Modal has been closed.") }}>
            <View style={styles.modal}>
              <View style={{ margin: 15 }}>
                <DataTable style={{ borderWidth: 1, borderColor: 'gray' }} >
                  <DataTable.Header style={styles.databeHeader} >
                    <DataTable.Title style={{ borderRightWidth: 1, borderRightColor: 'gray', marginRight: 10, }} textStyle={styles.HeaderText}>Meal Type</DataTable.Title>
                    <DataTable.Title textStyle={styles.HeaderText}>Allergens</DataTable.Title>
                  </DataTable.Header>
                  {
                    state.qrcodeinfo.length > 0 ?
                      state.qrcodeinfo.map((item, i) => (
                        item.MealTypeName === "Veg" ?
                          <DataTable.Row key={i} style={styles.databeBox}>
                            <DataTable.Cell style={{ borderRightWidth: 1, borderRightColor: 'gray', marginRight: 10 }} >{item.MealTypeName}</DataTable.Cell>
                            <DataTable.Cell>
                              {
                                item?.AllergensList.map((subitem, subi) => (
                                  console.log ( ContentURL + subitem?.ImagePath?.split("~")[1]),
                                  <Avatar.Image size={40} source={{ uri: ContentURL + subitem?.ImagePath?.split("~")[1] }} />
                                ))
                              }
                            </DataTable.Cell>

                          </DataTable.Row>
                          : <DataTable.Row key={i} style={styles.databeBox1}>
                            <DataTable.Cell style={{ borderRightWidth: 1, borderRightColor: 'gray', marginRight: 10 }} >{item.MealTypeName}</DataTable.Cell>

                            <DataTable.Cell>
                              {
                                item?.AllergensList.map((subitem, subi) => (
                                  <Avatar.Image size={40} source={{ uri: ContentURL + subitem?.ImagePath?.split("~")[1] }} />
                                ))
                              }
                            </DataTable.Cell>

                          </DataTable.Row>
                      ))
                      : <></>
                  }

                </DataTable>
              </View>
            </View>
            <View style={styles.ModelCloseButton}>
              <TouchableOpacity onPress={() => {
                this.setState({ isVisible: !this.state.isVisible }), this.scanner.reactivate()
              }} ><Text style={styles.ModelCloseButtontext}>OK</Text></TouchableOpacity>
            </View>

          </Modal>
        </>
      </View >
    );
  }
}

const styles = StyleSheet.create({



  container: {
    flex: 1,
  },
  databeBox: {
    // margin: 10,
    textAlign: 'center',
    backgroundColor: '#abf7b1',
    borderTopWidth: 1,
    borderTopColor: 'gray'
  },
  HeaderText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'black'
  },
  databeBox1: {
    textAlign: 'center',
    backgroundColor: '#ff726f',
    borderTopWidth: 1,
    borderTopColor: 'lightgray'
  },
  databeHeader: {
    textAlign: 'left',
    backgroundColor: 'lightpink',
    color: 'black'
  },
  HeaderContainer: {
    marginTop: 60,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  textBold: {
    fontWeight: '500',
    fontSize: 20,
    color: '#000',
  },
  buttonText: {
    fontSize: 21,
    color: '#000',
    marginBottom: 50
  },
  buttonTouchable: {
    padding: 16,
    marginBottom: 50
  },
  modal: {
    alignSelf: 'center',
    backgroundColor: "white",
    height: '80%',
    width: '95%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginTop: 80,
    marginHorizontal: 20,

  },
  text: {
    color: '#3f2949',
    marginVertical: 10
  },
  gridView: {
    marginTop: 10,
    flex: 1,
  },
  itemContainer: {
    justifyContent: 'flex-end',
    borderRadius: 5,
    padding: 10,
  },
  itemName: {
    fontSize: 16,
    color: 'black',
    fontWeight: '600',
  },
  itemCode: {
    fontWeight: '600',
    fontSize: 12,
    color: 'black',
  },
  TableText: {
    margin: 10,
    fontWeight: '600'
  },
  ModelCloseButton: {
    alignSelf: 'center',
    marginBottom: 10,
    backgroundColor: 'lightblue',
    width: '95%',
    height: 40,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    justifyContent: 'center'
  },
  ModelCloseButtontext: {
    textAlign: 'center',
    color: 'black',
    fontSize: 18,
    fontWeight: '600'
  },
  ImageStyle: {
    with: 35,
    height: 35
  },

});
export default CameraScreen;