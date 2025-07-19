import React from 'react';
import { View } from 'react-native-ui-lib';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import { useServices } from '@app/services';
import { appColors } from '@app/constants/colors';
import { Calendar } from 'react-native-calendars';

type DateObject = {
    dateString: string; // Format: 'YYYY-MM-DD'
    day: number;        // Day of the month
    month: number;      // Month (1-12)
    year: number;       // Year
    timestamp: number;  // Unix timestamp
};

export const CalendarDateSelect: React.FC<any> = ({ selectedDate, onSelect }) => {

    const { t } = useServices();
    const today = new Date().toISOString().split('T')[0]; // Get today's date in 'YYYY-MM-DD' format

    const onSelectDate = (day: any) => {
        onSelect(day)
    }
    return (
        <Calendar
            onDayPress={(day: DateObject) => {
                onSelectDate(day.dateString); // Update the selected date state
            }}
            markedDates={{
                [today]: {
                    customStyles: {
                        container: {
                            borderColor: appColors.primary, // Border color for the current date
                            borderWidth: 2,     // Border width
                            borderRadius: 8,    // Rounded corners
                        },
                        text: {
                            color: appColors.primary,       // Text color for the current date
                        },
                    },
                },
                [selectedDate]: {
                    selected: true,
                    customStyles: {
                        container: {
                            borderColor: appColors.primary, // Border color
                            borderWidth: 2,      // Border width
                            borderRadius: 8,     // Rounded corners
                        },
                        text: {
                            color: appColors.primary,      // Text color inside the border
                        },
                    },
                },
            }}
            markingType={'custom'} // Enable custom marking
            style={{
                backgroundColor: '#F2F2F2',
                borderRadius: 10,
                padding: 20
            }}
            theme={{
                calendarBackground: '#F2F2F2',
                textSectionTitleColor: appColors.black,
                selectedDayBackgroundColor: '',
                selectedDayTextColor: appColors.primary,
                todayTextColor: appColors.primary,
                dayTextColor: appColors.black,
                textDisabledColor: appColors.lightGray,
                arrowColor: appColors.secondary, // Color of the arrow
            }}
            renderArrow={(direction: any) => (
                <View
                    style={{
                        backgroundColor: appColors.primary,
                        padding: 10,
                        borderRadius: 10,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Ionicons
                        name={direction === 'left' ? 'chevron-back' : 'chevron-forward'}
                        size={20}
                        color={appColors.secondary}
                    />
                </View>
            )}
        />

    );
};
const styles = StyleSheet.create({

});
