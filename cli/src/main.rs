use std::process::ExitCode;

use rusu::error::Error;

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    match rusu::run(&args) {
        Ok(output) => {
            if !output.is_empty() {
                println!("{output}");
            }
            ExitCode::SUCCESS
        }
        Err(Error::Findings(text)) => {
            println!("{text}");
            ExitCode::FAILURE
        }
        Err(error) => {
            eprintln!("rusu: {error}");
            ExitCode::FAILURE
        }
    }
}
