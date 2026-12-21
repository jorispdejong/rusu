const SECONDS_OF_A_DAY: u64 = 86_400;

pub fn stamp(seconds_since_the_epoch: u64) -> String {
    let (year, month, day) = date_of(seconds_since_the_epoch / SECONDS_OF_A_DAY);
    let in_day = seconds_since_the_epoch % SECONDS_OF_A_DAY;
    format!("{year:04}-{month:02}-{day:02}T{:02}:{:02}:{:02}Z", in_day / 3600, in_day % 3600 / 60, in_day % 60)
}

pub fn is_stamp(text: &str) -> bool {
    let shape = "0000-00-00T00:00:00Z";
    let fits = text.len() == shape.len()
        && text
            .chars()
            .zip(shape.chars())
            .all(|(letter, model)| if model == '0' { letter.is_ascii_digit() } else { letter == model });
    if !fits {
        return false;
    }
    let number = |from: usize, to: usize| text[from..to].parse::<u32>().unwrap_or(u32::MAX);
    (1..=12).contains(&number(5, 7)) && (1..=31).contains(&number(8, 10)) && number(11, 13) < 24 && number(14, 16) < 60 && number(17, 19) < 60
}

fn date_of(days_since_the_epoch: u64) -> (u64, u64, u64) {
    let shifted = days_since_the_epoch + 719_468;
    let era = shifted / 146_097;
    let day_of_era = shifted % 146_097;
    let year_of_era = (day_of_era - day_of_era / 1_460 + day_of_era / 36_524 - day_of_era / 146_096) / 365;
    let day_of_year = day_of_era - (365 * year_of_era + year_of_era / 4 - year_of_era / 100);
    let shifted_month = (5 * day_of_year + 2) / 153;
    let day = day_of_year - (153 * shifted_month + 2) / 5 + 1;
    let month = if shifted_month < 10 { shifted_month + 3 } else { shifted_month - 9 };
    let year = year_of_era + era * 400 + u64::from(month <= 2);
    (year, month, day)
}

#[cfg(test)]
mod tests {
    use super::{is_stamp, stamp};

    #[test]
    fn a_stamp_is_the_moment_in_utc_to_the_second() {
        assert_eq!(stamp(0), "1970-01-01T00:00:00Z");
        assert_eq!(stamp(951_782_399), "2000-02-28T23:59:59Z");
        assert_eq!(stamp(951_782_400), "2000-02-29T00:00:00Z");
        assert_eq!(stamp(1_709_251_199), "2024-02-29T23:59:59Z");
        assert_eq!(stamp(1_709_251_200), "2024-03-01T00:00:00Z");
        assert_eq!(stamp(1_797_840_191), "2026-12-21T08:03:11Z");
        assert_eq!(stamp(4_102_444_800), "2100-01-01T00:00:00Z");
    }

    #[test]
    fn a_stamp_is_known_by_its_shape() {
        assert!(is_stamp("2026-12-21T08:03:11Z"));
        assert!(is_stamp(&stamp(1_797_840_191)));
        for wrong in [
            "",
            "2026-12-21",
            "2026-12-21 08:03:11Z",
            "2026-12-21T08:03:11",
            "2026-12-21T08:03:11+01",
            "2026-13-21T08:03:11Z",
            "2026-12-00T08:03:11Z",
            "2026-12-21T24:03:11Z",
            "2026-12-21T08:60:11Z",
            "2026-12-21T08:03:60Z",
            "2026-12-21T08:03:1éZ",
        ] {
            assert!(!is_stamp(wrong), "{wrong}");
        }
    }
}
